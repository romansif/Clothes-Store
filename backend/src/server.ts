import 'dotenv/config';

import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import compression from 'compression';
import express, { type NextFunction, type Request, type Response } from 'express';

import authRoutes from '#routes/auth.routes.ts';
import contactRoutes from "#routes/contact.routes";
import usersRoutes from '#routes/users.routes.ts';
import addressesRoutes from '#routes/addresses.routes.ts';
import paymentsRoutes from '#routes/payments.routes.ts';
import checkoutRoutes from '#routes/checkout.routes.ts';

import productsRoutes from '#routes/products.routes.ts';
import cartRoutes from '#routes/cart.routes.ts';
import favoritesRoutes from '#routes/favorite.routes.ts';
import ordersRoutes from '#routes/orders.routes.ts';
import reviewsRoutes from '#routes/reviews.routes.ts';
import conversationRoutes from "#routes/conversation.routes";

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION:', err);
    process.exit(1);
});

process.on('unhandledRejection', (err) =>
    console.error('UNHANDLED REJECTION:', err)
);

app.get('/health', (_req, res) => {
    res.set('Cache-Control', 'no-store').json({ ok: true });
});

app.use(compression());

// ───────────── Заголовки безопасности ─────────────
app.use(helmet({
    // картинки с /uploads показываются на сайте с другого домена,
    // иначе helmet (по умолчанию same-origin) их заблокирует
    crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// ───────────── CORS ─────────────
const normalizeOrigin = (origin: string) => origin.trim().replace(/\/+$/, '');

const allowedOrigins = new Set(
    [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        ...(process.env.FRONTEND_URL ?? '').split(','),
    ]
        .map(normalizeOrigin)
        .filter(Boolean),
);

const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
        // запросы без Origin (curl, health-check) пропускаем
        if (!origin) return callback(null, true);

        if (allowedOrigins.has(normalizeOrigin(origin))) return callback(null, true);

        console.warn('Blocked CORS origin:', { received: origin });
        return callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));

// ───────────── Защита от CSRF ─────────────
// Куки SameSite=None, поэтому изменяющие запросы принимаем только с разрешённого Origin.
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

app.use((req, res, next) => {
    if (SAFE_METHODS.has(req.method)) return next();

    const origin = req.headers.origin;
    if (origin && !allowedOrigins.has(normalizeOrigin(origin))) {
        return res.status(403).json({ error: 'Forbidden origin' });
    }

    next();
});

// ───────────── Логирование POST (без тела запроса) ─────────────
app.use((req, res, next) => {
    if (req.method === 'POST') {
        console.log('→', req.method, req.originalUrl, req.headers['content-length'] ?? '?', 'bytes');

        res.on('finish', () =>
            console.log('←', res.statusCode, req.originalUrl)
        );

        res.on('close', () => {
            if (!res.writableFinished) {
                console.log('✕ connection closed:', req.originalUrl);
            }
        });
    }

    next();
});

// ───────────── Лимиты запросов ─────────────
const apiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Try again later.' },
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Try again later.' },
});

app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter);

// ───────────── Парсеры тела ─────────────
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use(express.urlencoded({
    limit: '2mb',
    extended: true,
}));

// ───────────── Файлы ─────────────
app.get('/uploads/*path', (req, res) => {
    const parts = [req.params.path].flat().join('/').split('/');

    if (parts.some((part) => part === '..' || part === '.')) {
        return res.status(400).json({ error: 'Bad path' });
    }

    const base = process.env.SUPABASE_URL!.replace(/\/$/, '');

    res.set('Cache-Control', 'public, max-age=604800');

    res.redirect(
        302,
        `${base}/storage/v1/object/public/uploads/${encodeURI(parts.join('/'))}`
    );
});

// ───────────── API ─────────────
const apiRoutes = [
    contactRoutes,
    authRoutes,
    usersRoutes,
    addressesRoutes,
    paymentsRoutes,
    checkoutRoutes,
    productsRoutes,
    cartRoutes,
    favoritesRoutes,
    ordersRoutes,
    reviewsRoutes,
    conversationRoutes
];

app.use('/api', apiRoutes);

app.use((_req: Request, res: Response) => {
    res.status(404).json({
        error: 'Маршрут не найден',
    });
});

interface CustomError extends Error {
    status?: number;
}

app.use((
    err: CustomError,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    console.error('❌ Ошибка сервера:', err.stack || err.message);

    const status = err.status || 500;

    res.status(status).json({
        // в проде не отдаём клиенту внутренности серверных ошибок
        error: status >= 500 && isProduction
            ? 'Внутренняя ошибка сервера'
            : err.message || 'Внутренняя ошибка сервера',
    });
});

const server = app.listen(PORT, () => {
    console.log(`✓ Сервер запущен на порту ${PORT}`);
    console.log(`API: http://localhost:${PORT}/api`);
});

// Render шлёт SIGTERM при деплое: даём текущим запросам завершиться, а не обрываем их
const shutdown = (signal: string) => {
    console.log(`${signal} received, closing the server`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
