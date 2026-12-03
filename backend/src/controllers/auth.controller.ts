import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import { v4 as uuidv4 } from 'uuid';
import { OAuth2Client } from 'google-auth-library';
import { type Request, type Response } from 'express';
import { supabase } from '#db/supabase.ts';
import { unwrap, unwrapOrConflict, isUuid } from '#db/query.ts';
import { type JwtCustomPayload, type TokenPayload } from '../interfaces.ts';
import {
    ACCESS_SECRET, REFRESH_SECRET, ACCESS_TTL_MS, REFRESH_TTL_MS,
    accessCookieOptions, refreshCookieOptions, clearCookieOptions,
} from '#config/auth.config';
import {
    type Row, HttpError, handle, clientKey, rateLimit, assertNotLimited, recordHit, clearHits,
    cleanText, isPlainObject, normalizeEmail, stripUserSecrets,
} from '#db/security';
import {createResetCode, tooMany, verifyResetCode} from "../services/reset-code.service";
import {sendMail} from "../services/mail.service";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const ROLES = ['Buyer', 'Seller'] as const;

type Role = typeof ROLES[number];

const isRole = (value: unknown): value is Role =>
    typeof value === 'string' && (ROLES as readonly string[]).includes(value);

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;
const MAX_SESSIONS_PER_USER = 5;
const LOGIN_MAX_FAILURES = 10;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

const INVALID_CREDENTIALS = { email: 'Invalid email or password', password: 'Invalid email or password' };

const DUMMY_HASH = bcrypt.hashSync('timing-equalizer', 10);

const hashToken = (token: string) => crypto.createHash('sha256').update(token).digest('hex');

const signAccessToken = (user: Row) =>
    jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        ACCESS_SECRET,
        { algorithm: 'HS256', expiresIn: Math.floor(ACCESS_TTL_MS / 1000) },
    );

const signRefreshToken = (user: Row) =>
    jwt.sign(
        { userId: user.id, jti: crypto.randomUUID() },
        REFRESH_SECRET,
        { algorithm: 'HS256', expiresIn: Math.floor(REFRESH_TTL_MS / 1000) },
    );

const rotateSession = (user: Row, replacedRefreshToken?: string) => {
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    const replaced = replacedRefreshToken ? hashToken(replacedRefreshToken) : null;
    const kept: string[] = (Array.isArray(user.refreshTokens) ? user.refreshTokens : [])
        .filter((hash: string) => hash !== replaced);

    user.refreshTokens = [...kept, hashToken(refreshToken)].slice(-MAX_SESSIONS_PER_USER);
    return { accessToken, refreshToken };
};

const saveSessions = async (user: Row): Promise<void> => {
    unwrap(await supabase.from('users').update({ refreshTokens: user.refreshTokens }).eq('id', user.id));
};

const findUserByEmailRole = async (email: string, role: Role): Promise<Row | null> =>
    unwrap(await supabase.from('users').select('*').eq('email', email).eq('role', role).maybeSingle());

const findUsersByEmail = async (email: string): Promise<Row[]> =>
    unwrap(await supabase.from('users').select('*').eq('email', email)) ?? [];

const findUsersByEmailName = async (email: string, name: string): Promise<Row | null> => {
    const rows = unwrap(
        await supabase.from('users').select('*').eq('email', email).eq('name', name).limit(1),
    ) as Row[] | null;
    return rows?.[0] ?? null;
};
const setSessionCookies = (res: Response, tokens: { accessToken: string; refreshToken: string }) => {
    res.cookie('accessToken', tokens.accessToken, accessCookieOptions);
    res.cookie('refreshToken', tokens.refreshToken, refreshCookieOptions);
};

const clearSessionCookies = (res: Response) => {
    res.clearCookie('accessToken', clearCookieOptions);
    res.clearCookie('refreshToken', clearCookieOptions);
};

const readRefreshCookie = (req: Request): string | null => {
    const token = req.cookies?.refreshToken;
    return typeof token === 'string' && token ? token : null;
};

const authController = {
    register: handle('Failed to register the new user', async (req, res) => {
        rateLimit(`register:${clientKey(req)}`, 20, 60 * 60 * 1000);

        const body = isPlainObject(req.body) ? req.body : {};
        const { role, password } = body;

        if (!isRole(role)) {
            throw new HttpError(400, 'Invalid account role.');
        }

        const email = normalizeEmail(body.email);
        if (!email) {
            throw new HttpError(400, 'Invalid email address.', { email: 'Enter a valid email address.' });
        }

        if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
            throw new HttpError(400, 'Invalid password.', {
                password: `Password must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters long.`,
            });
        }

        const name = cleanText(body.name, 100);
        if (!name) {
            throw new HttpError(400, 'Name is required.', { name: 'Name is required.' });
        }

        const surName = body.surName === undefined || body.surName === null ? '' : cleanText(body.surName, 100);
        if (surName === null) {
            throw new HttpError(400, 'Invalid surname.', { surName: 'Surname is too long.' });
        }

        const phone = body.phone === undefined || body.phone === null ? '' : cleanText(body.phone, 32);
        if (phone === null) {
            throw new HttpError(400, 'Invalid phone number.', { phone: 'Phone number is invalid.' });
        }

        const candidates: Row[] = unwrap(await supabase.from('users').select('id, role').eq('email', email));

        if (candidates.length >= 2) {
            throw new HttpError(400, `This email is already registered for both Buyer and Seller accounts.`, {
                email: `Limit reached. You can only have one Buyer and one Seller account per email.`,
            });
        }

        const alreadyTaken = () => new HttpError(400, `An account with this email already exists as a ${role}.`, {
            email: `This email is already taken by a ${role} account.`,
        });

        if (candidates.some(u => u.role === role)) {
            throw alreadyTaken();
        }

        const newUser: Row = {
            id: uuidv4(),
            role,
            name,
            surName,
            phone,
            email,
            password: await bcrypt.hash(password, 10),
            avatarUrl: 'uploads/avatars/default-avatar.webp',
            created_at: new Date().toISOString(),
            refreshTokens: [],
        };

        const tokens = rotateSession(newUser);

        unwrapOrConflict(await supabase.from('users').insert(newUser), alreadyTaken());

        setSessionCookies(res, tokens);
        res.status(201).json({ ...stripUserSecrets(newUser), accessToken: tokens.accessToken });
    }),

    login: handle('Failed to login', async (req, res) => {
        const body = isPlainObject(req.body) ? req.body : {};
        const { password, role } = body;
        const email = normalizeEmail(body.email);

        if (!email || typeof password !== 'string' || !password || password.length > 200 || !isRole(role)) {
            throw new HttpError(400, 'Email, password and role are required.');
        }

        const limitKey = `login:${clientKey(req)}:${email}`;
        assertNotLimited(limitKey, LOGIN_MAX_FAILURES);

        const user = await findUserByEmailRole(email, role);

        const hash = user && typeof user.password === 'string' && user.password ? user.password : DUMMY_HASH;
        const passwordMatches = await bcrypt.compare(password, hash);

        if (!user || hash === DUMMY_HASH) {
            recordHit(limitKey, LOGIN_WINDOW_MS);
            throw new HttpError(400, 'Invalid email or password', INVALID_CREDENTIALS);
        }

        if (!passwordMatches) {
            recordHit(limitKey, LOGIN_WINDOW_MS);
            throw new HttpError(400, 'Invalid email or password', INVALID_CREDENTIALS);
        }

        clearHits(limitKey);

        const tokens = rotateSession(user);
        await saveSessions(user);

        setSessionCookies(res, tokens);
        res.json({ ...stripUserSecrets(user), accessToken: tokens.accessToken });
    }),

    sendCode: handle('Failed to send a code', async (req, res) => {
        const body = isPlainObject(req.body) ? req.body : {};
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const email = normalizeEmail(body.email);

        if (!email || !name) {
            throw new HttpError(400, 'Name and email are required.');
        }

        if (tooMany(`send:${email}`, 20, 15 * 60 * 1000)) {
            throw new HttpError(429, 'Too many requests. Try again later.');
        }

        const user = await findUsersByEmailName(email, name);
        console.log('[reset] user found:', !!user, email);

        if (user) {
            const code = createResetCode(user);

            void sendMail(
                email,
                'Сброс пароля — THE NOIR',
                `
  <div style="margin:0;padding:40px 15px;background:#0a0a0a;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
    <div style="max-width:520px;margin:0 auto;background:#111111;border:1px solid #252525;border-radius:12px;overflow:hidden;">

      <div style="padding:32px 30px;text-align:center;border-bottom:1px solid #252525;">
        <h1 style="margin:0;font-size:26px;letter-spacing:7px;font-weight:700;color:#ffffff;">
          THE NOIR
        </h1>
        <p style="margin:10px 0 0;color:#777777;font-size:11px;letter-spacing:3px;text-transform:uppercase;">
          Timeless style. Modern identity.
        </p>
      </div>

      <div style="padding:35px 30px;">
        <p style="margin:0 0 12px;color:#999999;font-size:12px;letter-spacing:2px;text-transform:uppercase;">
          Account security
        </p>

        <h2 style="margin:0 0 18px;font-size:24px;font-weight:600;color:#ffffff;">
          Восстановление пароля
        </h2>

        <p style="margin:0 0 25px;color:#b5b5b5;font-size:14px;line-height:1.8;">
          Мы получили запрос на изменение пароля вашего аккаунта THE NOIR.
          Используйте код ниже, чтобы подтвердить свою личность и продолжить восстановление доступа.
        </p>

        <div style="padding:25px 15px;background:#1a1a1a;border:1px solid #333333;border-radius:8px;text-align:center;">
          <p style="margin:0 0 15px;color:#888888;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
            Ваш код подтверждения
          </p>

          <div style="font-size:32px;font-weight:700;letter-spacing:9px;color:#ffffff;">
            ${code}
          </div>

          <p style="margin:15px 0 0;color:#888888;font-size:12px;">
            Код действителен в течение 10 минут
          </p>
        </div>

        <div style="margin-top:28px;padding:18px;background:#191414;border-left:3px solid #a65b5b;border-radius:3px;">
          <p style="margin:0 0 7px;color:#e0a0a0;font-size:13px;font-weight:600;">
            Важная информация
          </p>
          <p style="margin:0;color:#aaaaaa;font-size:12px;line-height:1.7;">
            Если вы не запрашивали сброс пароля, проигнорируйте это письмо.
            Ваш текущий пароль останется без изменений.
            Никому не сообщайте этот код, даже представителям THE NOIR.
          </p>
        </div>

        <p style="margin:28px 0 0;color:#888888;font-size:13px;line-height:1.7;">
          Если у вас возникли вопросы или проблемы с доступом к аккаунту,
          обратитесь в нашу службу поддержки.
        </p>
      </div>

      <div style="padding:22px 30px;border-top:1px solid #252525;text-align:center;">
        <p style="margin:0 0 8px;color:#777777;font-size:11px;">
          THE NOIR — Refined essentials. Distinct identity.
        </p>
        <p style="margin:0;color:#555555;font-size:10px;">
          © ${new Date().getFullYear()} THE NOIR. All rights reserved.
        </p>
        <p style="margin:12px 0 0;color:#444444;font-size:10px;">
          Это автоматическое сообщение. Пожалуйста, не отвечайте на него.
        </p>
      </div>

    </div>
  </div>
  `,
            ).then(() => console.log('[mail] accepted by Brevo:', email))
                .catch((err) => console.error('[mail] send failed:', err));
        }

        // всегда один и тот же ответ, чтобы нельзя было узнать, какие email зарегистрированы
        res.json({ ok: true });
    }),

    verifyCode: handle('Failed to verify code', async (req, res) => {
        const body = isPlainObject(req.body) ? req.body : {};
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const email = normalizeEmail(body.email);
        const code = typeof body.code === 'string' ? body.code.trim() : '';

        if (!email || !name || !code) {
            throw new HttpError(400, 'Name, email and code are required.');
        }
        if (tooMany(`reset:${email}`, 10, 15 * 60 * 1000)) {
            throw new HttpError(429, 'Too many attempts. Request a new code later.');
        }

        const user = await findUsersByEmailName(email, name);

        if (!user || !verifyResetCode(user, code)) {
            throw new HttpError(400, 'Invalid or expired code.');
        }

        res.json({ ok: true });
    }),

    resetPassword: handle('Failed to reset password', async (req, res) => {
        const body = isPlainObject(req.body) ? req.body : {};
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const email = normalizeEmail(body.email);
        const code = typeof body.code === 'string' ? body.code.trim() : '';
        const newPassword = typeof body.password === 'string' ? body.password : '';

        if (!email || !name || !code) {
            throw new HttpError(400, 'Name, email and code are required.');
        }
        if (newPassword.length < MIN_PASSWORD_LENGTH || newPassword.length > MAX_PASSWORD_LENGTH) {
            throw new HttpError(400, `Password must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters.`);
        }
        if (tooMany(`reset:${email}`, 10, 15 * 60 * 1000)) {
            throw new HttpError(429, 'Too many attempts. Request a new code later.');
        }

        const user = await findUsersByEmailName(email, name);

        if (!user || !verifyResetCode(user, code)) {
            throw new HttpError(400, 'Invalid or expired code.');
        }

        const password = await bcrypt.hash(newPassword, 10);


        unwrap(await supabase.from('users').update({ password, refreshTokens: [] }).eq('id', user.id));

        res.json({ ok: true });
    }),

    google: handle('Failed to login with Google', async (req, res) => {
        rateLimit(`google:${clientKey(req)}`, 30, 15 * 60 * 1000);

        const body = isPlainObject(req.body) ? req.body : {};
        const { credential } = body;

        if (typeof credential !== 'string' || !credential) {
            throw new HttpError(400, 'Google credential is required');
        }

        const requestedRole: Role | null = isRole(body.role) ? body.role : null;

        if (requestedRole === 'Seller') {
            throw new HttpError(403, 'Sellers must register with email and password.');
        }

        const intent: 'signIn' | 'signUp' = body.intent === 'signUp' ? 'signUp' : 'signIn';

        let payload: TokenPayload | undefined;
        try {
            const ticket = await googleClient.verifyIdToken({
                idToken: credential,
                audience: process.env.GOOGLE_CLIENT_ID,
            });
            payload = ticket.getPayload() as unknown as TokenPayload | undefined;
        } catch {
            throw new HttpError(401, 'Invalid Google token');
        }

        if (!payload) {
            throw new HttpError(400, 'Invalid Google token payload');
        }

        const { sub, given_name, family_name, name, picture, email_verified } = payload;
        const email = normalizeEmail(payload.email);

        if (!email) {
            throw new HttpError(400, 'Invalid Google token payload');
        }

        if (!email_verified) {
            throw new HttpError(401, 'Email is not verified');
        }

        const accounts = await findUsersByEmail(email);

        if (accounts.some(a => a.googleId && a.googleId !== sub)) {
            throw new HttpError(401, 'This account is linked to a different Google profile');
        }

        let user: Row | null = null;

        if (requestedRole) {
            user = accounts.find(a => a.role === requestedRole) ?? null;
        } else if (accounts.length === 1) {
            user = accounts[0];
        } else if (accounts.length === 0 && intent === 'signIn') {
            throw new HttpError(404, 'No account found for this Google profile. Please sign up first.', {
                email: 'ACCOUNT_NOT_FOUND',
            });
        } else {
            throw new HttpError(
                400,
                accounts.length === 0 ? 'Role is required for first sign-in' : 'Choose which account to sign in to',
                { role: 'ROLE_REQUIRED' },
            );
        }

        let tokens: { accessToken: string; refreshToken: string };

        if (!user) {
            if (intent !== 'signUp') {
                throw new HttpError(404, 'No account found for this Google profile. Please sign up first.', {
                    email: 'ACCOUNT_NOT_FOUND',
                });
            }
            user = {
                id: uuidv4(),
                email,
                role: requestedRole,
                name: given_name || name || email.split('@')[0],
                surName: family_name || '',
                avatarUrl: picture || '',
                privatePhone: '',
                googleId: sub,
                created_at: new Date().toISOString(),
                password: '',
                refreshTokens: [],
            };
            tokens = rotateSession(user);

            unwrapOrConflict(
                await supabase.from('users').insert(user),
                new HttpError(409, 'Account is being created, please try again'),
            );
        } else {
            user.googleId = user.googleId || sub;
            tokens = rotateSession(user);

            unwrap(
                await supabase.from('users')
                    .update({ googleId: user.googleId, refreshTokens: user.refreshTokens })
                    .eq('id', user.id),
            );
        }

        setSessionCookies(res, tokens);
        res.json({ ...stripUserSecrets(user), accessToken: tokens.accessToken });
    }),

    sendSmsCode: async (_req: Request, res: Response) => {
        res.status(501).json({ message: 'SMS sending is not supported in local file mode' });
    },

    verifySmsCode: async (_req: Request, res: Response) => {
        res.status(501).json({ message: 'SMS verification is not supported in local file mode' });
    },

    logout: handle('Failed to logout', async (req, res) => {
        const refreshToken = readRefreshCookie(req);

        if (refreshToken) {
            try {
                const decoded = jwt.verify(refreshToken, REFRESH_SECRET, { algorithms: ['HS256'] }) as JwtCustomPayload;

                if (isUuid(decoded.userId)) {
                    const user = unwrap(
                        await supabase.from('users').select('id, refreshTokens').eq('id', decoded.userId).maybeSingle(),
                    );

                    if (user && Array.isArray(user.refreshTokens)) {
                        const hash = hashToken(refreshToken);
                        user.refreshTokens = user.refreshTokens.filter((h: string) => h !== hash);
                        await saveSessions(user);
                    }
                }
            } catch {

            }
        }

        clearSessionCookies(res);
        res.json({ success: true, message: 'Successfully logged out of the system' });
    }),

    refresh: handle('Failed to refresh', async (req, res) => {
        const refreshToken = readRefreshCookie(req);

        if (!refreshToken) {
            throw new HttpError(403, 'Refresh token missing');
        }

        let decoded: JwtCustomPayload;
        try {
            decoded = jwt.verify(refreshToken, REFRESH_SECRET, { algorithms: ['HS256'] }) as JwtCustomPayload;
        } catch {
            throw new HttpError(403, 'Refresh token expired');
        }

        const user = isUuid(decoded.userId)
            ? unwrap(await supabase.from('users').select('*').eq('id', decoded.userId).maybeSingle())
            : null;

        const hash = hashToken(refreshToken);
        const known = !!user && Array.isArray(user.refreshTokens) && user.refreshTokens.includes(hash);

        if (!user || !known) {
            if (user) {
                user.refreshTokens = [];
                await saveSessions(user);
            }
            clearSessionCookies(res);
            throw new HttpError(403, 'Refresh token is invalid or revoked');
        }

        const tokens = rotateSession(user, refreshToken);
        await saveSessions(user);

        setSessionCookies(res, tokens);
        res.json({ success: true, accessToken: tokens.accessToken });
    }),
};

export default authController;