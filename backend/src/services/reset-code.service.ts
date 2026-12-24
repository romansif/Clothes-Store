import crypto from 'node:crypto';
import type { Row } from "#middleware/security";

const KEY = process.env.RESET_CODE_SECRET ?? '';

if (KEY.length < 32) {
    throw new Error('RESET_CODE_SECRET must be at least 32 characters');
}
const STEP_MS = 10 * 60 * 1000;

const make = (user: Row, bucket: number): string => {
    const digest = crypto.createHmac('sha256', KEY)
        .update(`${String(user.id)}|${String(user.password ?? '')}|${bucket}`)
        .digest();
    return String(digest.readUInt32BE(0) % 1_000_000).padStart(6, '0');
};

export const createResetCode = (user: Row) =>
    make(user, Math.floor(Date.now() / STEP_MS));

export const verifyResetCode = (user: Row, code: string): boolean => {
    if (!/^\d{6}$/.test(code)) return false;
    const bucket = Math.floor(Date.now() / STEP_MS);
    return [0, 1].some((back) => {
        const expected = Buffer.from(make(user, bucket - back));
        const given = Buffer.from(code);
        return crypto.timingSafeEqual(expected, given);
    });
};