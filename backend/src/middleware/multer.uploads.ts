import path from 'node:path';
import crypto from 'node:crypto';
import multer, { type FileFilterCallback } from 'multer';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { supabase } from '#db/supabase';
import { isImageFile, getUploadedFiles, HttpError } from '#middleware/security';

const BUCKET = 'uploads';

const EXTENSION_BY_MIME: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'image/webp': '.webp',
};

const ALLOWED_EXTENSIONS = /\.(jpeg|jpg|png|gif|webp)$/i;

const fileFilter = (_req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const isExtensionValid = ALLOWED_EXTENSIONS.test(path.extname(file.originalname));
    const isMimeValid = Object.hasOwn(EXTENSION_BY_MIME, file.mimetype);
    if (!isExtensionValid || !isMimeValid) return cb(new Error('Only images are allowed!'));
    cb(null, true);
};

const storeInSupabase = (folder: string, prefix: string): RequestHandler =>
    async (req: Request, _res: Response, next: NextFunction) => {
        try {
            const files = getUploadedFiles(req);

            if (!files.every(isImageFile)) {
                throw new HttpError(400, 'Only JPEG, PNG, WebP, GIF or AVIF images are allowed.');
            }

            for (const file of files) {
                const unique = crypto.randomBytes(16).toString('hex');
                const extension = EXTENSION_BY_MIME[file.mimetype] ?? '';
                const filename = `${prefix}-${Date.now()}-${unique}${extension}`;

                const { error } = await supabase.storage
                    .from(BUCKET)
                    .upload(`${folder}/${filename}`, file.buffer, {
                        contentType: file.mimetype,
                        cacheControl: '31536000',
                        upsert: false,
                    });

                if (error) throw new HttpError(500, `Image upload failed: ${error.message}`);

                file.filename = filename; // контроллеры используют file.filename
            }
            next();
        } catch (err) {
            next(err);
        }
    };

const createUpload = (folder: string, prefix: string) => {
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
    const store = storeInSupabase(folder, prefix);

    return {
        single: (field: string) => [m.single(field), store],
        array: (field: string, max?: number) => [m.array(field, max), store],
    };
};

export const productUpload = createUpload('products', 'product');
export const reviewUpload = createUpload('reviews', 'review');
export const avatarUpload = createUpload('avatars', 'avatar');
export const messageUpload = createUpload('messages', 'message');