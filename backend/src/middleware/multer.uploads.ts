import path from 'node:path';
import crypto from 'node:crypto';
import multer, { type FileFilterCallback } from 'multer';
import sharp from 'sharp';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { supabase } from '#db/supabase';
import {
    isImageFile, getUploadedFiles, HttpError, trackUpload, removeStorageKeys, RESIZED_WIDTHS,
} from '#middleware/security';

const BUCKET = 'uploads';
const CACHE_CONTROL = '31536000'; // имена файлов уникальные, поэтому кэшируем на год

type UploadOptions = {
    width: number;      // максимальная ширина основного файла
    variants: boolean;  // делать ли миниатюры (нужны только там, где есть списки карточек)
};

const EXTENSION_BY_MIME: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'image/webp': '.webp',
};

const ALLOWED_EXTENSIONS = /\.(jpeg|jpg|png|gif|webp)$/i;

// на бесплатном Render мало памяти: sharp обрабатывает по одной картинке и без своего кэша
sharp.cache(false);
sharp.concurrency(1);

const fileFilter = (_req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const isExtensionValid = ALLOWED_EXTENSIONS.test(path.extname(file.originalname));
    const isMimeValid = Object.hasOwn(EXTENSION_BY_MIME, file.mimetype);
    if (!isExtensionValid || !isMimeValid) return cb(new Error('Only images are allowed!'));
    cb(null, true);
};

const resize = (input: Buffer, width: number, quality: number): Promise<Buffer> =>
    sharp(input, { limitInputPixels: 50_000_000 }) // защита от «бомб»: огромные по размеру, но лёгкие файлы
        .rotate() // учитываем ориентацию с телефона
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toBuffer();

const put = async (key: string, body: Buffer, contentType: string): Promise<void> => {
    const { error } = await supabase.storage.from(BUCKET).upload(key, body, {
        contentType,
        cacheControl: CACHE_CONTROL,
        upsert: false,
    });
    if (error) throw new HttpError(500, `Image upload failed: ${error.message}`);
};

// Сохраняет одну картинку. Возвращает имя основного файла и ключи всего, что загрузили.
//   x-r.webp      — основной файл (до options.width px)
//   x-r-400.webp  — миниатюра для карточек
//   x-r-800.webp  — средний размер
// Метка «-r» позволяет фронту отличить новые фото от старых, у которых миниатюр нет.
const storeImage = async (folder: string, prefix: string, file: Express.Multer.File, options: UploadOptions) => {
    const base = `${prefix}-${Date.now()}-${crypto.randomBytes(16).toString('hex')}`;

    // GIF не перекодируем, иначе пропадёт анимация
    if (file.mimetype === 'image/gif') {
        const filename = `${base}.gif`;
        const key = `${folder}/${filename}`;
        await put(key, file.buffer, 'image/gif');
        return { filename, keys: [key] };
    }

    let main: Buffer;
    const small: Buffer[] = [];
    try {
        main = await resize(file.buffer, options.width, 80);
        if (options.variants) {
            for (const width of RESIZED_WIDTHS) small.push(await resize(file.buffer, width, 75));
        }
    } catch {
        throw new HttpError(400, 'The image is corrupted or too large.');
    }

    if (!options.variants) {
        const filename = `${base}.webp`;
        const key = `${folder}/${filename}`;
        await put(key, main, 'image/webp');
        return { filename, keys: [key] };
    }

    const filename = `${base}-r.webp`;
    const uploads = [
        { key: `${folder}/${filename}`, body: main },
        ...RESIZED_WIDTHS.map((width, i) => ({ key: `${folder}/${base}-r-${width}.webp`, body: small[i]! })),
    ];

    const results = await Promise.allSettled(uploads.map(({ key, body }) => put(key, body, 'image/webp')));
    const keys = uploads.map(({ key }) => key);

    const failed = results.find((r): r is PromiseRejectedResult => r.status === 'rejected');
    if (failed) {
        removeStorageKeys(keys); // часть файлов могла загрузиться
        throw failed.reason;
    }
    return { filename, keys };
};

const storeInSupabase = (folder: string, prefix: string, options: UploadOptions): RequestHandler =>
    async (req: Request, _res: Response, next: NextFunction) => {
        const files = getUploadedFiles(req);
        const stored: string[] = [];

        try {
            if (!files.every(isImageFile)) {
                throw new HttpError(400, 'Only JPEG, PNG, WebP, GIF or AVIF images are allowed.');
            }

            for (const file of files) {
                const { filename, keys } = await storeImage(folder, prefix, file, options);

                stored.push(...keys);
                trackUpload(file, keys); // чтобы handle() мог удалить файлы, если дальше что-то пойдёт не так
                file.filename = filename; // контроллеры используют file.filename
            }
            next();
        } catch (err) {
            removeStorageKeys(stored); // уже загруженные файлы этого запроса не нужны
            next(err);
        }
    };

const createUpload = (folder: string, prefix: string, options: UploadOptions) => {
    const m = multer({
        storage: multer.memoryStorage(),
        fileFilter,
        limits: {
            fileSize: 5 * 1024 * 1024,
            fields: 50,
            fieldSize: 1024 * 1024,
            parts: 60,
        },
    });
    const store = storeInSupabase(folder, prefix, options);

    return {
        single: (field: string) => [m.single(field), store],
        array: (field: string, max?: number) => [m.array(field, max), store],
    };
};

export const productUpload = createUpload('products', 'product', { width: 1600, variants: true });
export const reviewUpload = createUpload('reviews', 'review', { width: 1200, variants: false });
export const avatarUpload = createUpload('avatars', 'avatar', { width: 512, variants: false });
export const messageUpload = createUpload('messages', 'message', { width: 1200, variants: false });