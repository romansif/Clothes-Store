
import 'dotenv/config';

import cors from 'cors';
import cookieParser from 'cookie-parser';
import express, { type NextFunction, type Request, type Response } from 'express';

import authRoutes from '#routes/auth.routes.ts';
import usersRoutes from '#routes/users.routes.ts';
import addressesRoutes from '#routes/addresses.routes.ts';
import paymentsRoutes from '#routes/payments.routes.ts';

import productsRoutes from '#routes/products.routes.ts';
import cartRoutes from '#routes/cart.routes.ts';
import favoritesRoutes from '#routes/favorite.routes.ts';
import ordersRoutes from '#routes/orders.routes.ts';
import reviewsRoutes from '#routes/reviews.routes.ts';

const app = express();

app.set('trust proxy', 1);

const PORT = process.env.PORT || 3000;

const allowedOrigins = new Set([
    'https://the-noir.onrender.com',
    'http://localhost:5173',
]);

console.log('FRONTEND_URL:', JSON.stringify(process.env.FRONTEND_URL));
console.log('ALLOWED ORIGINS:', [...allowedOrigins]);

const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
        const normalizedOrigin = origin?.trim().replace(/\/+$/, '');

        console.log('========== CORS DEBUG ==========');
        console.log('Received origin:', JSON.stringify(origin));
        console.log('Normalized origin:', JSON.stringify(normalizedOrigin));
        console.log('Allowed origins:', [...allowedOrigins]);
        console.log('Is allowed:', !origin || allowedOrigins.has(normalizedOrigin!));
        console.log('================================');

        if (!origin || allowedOrigins.has(normalizedOrigin!)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    },
};

process.on('uncaughtException', (err) =>
    console.error('UNCAUGHT EXCEPTION:', err)
);

process.on('unhandledRejection', (err) =>
    console.error('UNHANDLED REJECTION:', err)
);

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

app.use(cors(corsOptions));

console.log('CORS allowed origins:', allowedOrigins);

app.use(express.json({ limit: '50mb' }));
app.use(cookieParser());
app.use(express.urlencoded({
    limit: '50mb',
    extended: true,
}));

app.get('/uploads/*path', (req, res) => {
    const key = [req.params.path].flat().join('/');
    const base = process.env.SUPABASE_URL!.replace(/\/$/, '');

    res.set('Cache-Control', 'public, max-age=86400');

    res.redirect(
        302,
        `${base}/storage/v1/object/public/uploads/${encodeURI(key)}`
    );
});

const apiRoutes = [
    authRoutes,
    usersRoutes,
    addressesRoutes,
    paymentsRoutes,
    productsRoutes,
    cartRoutes,
    favoritesRoutes,
    ordersRoutes,
    reviewsRoutes,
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

    res.status(err.status || 500).json({
        error: err.message || 'Внутренняя ошибка сервера',
    });
});


app.listen(PORT, () => {
    console.log(`✓ Сервер запущен на порту ${PORT}`);
    console.log(`API: http://localhost:${PORT}/api`);
});
