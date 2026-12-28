import { setTimeout as sleep } from 'node:timers/promises';
import { supabase } from '#db/supabase.ts';
import { unwrap, isUuid } from '#db/query.ts';
import {
    type Row, HttpError, handle, param, requireUser, isPlainObject, rateLimit,
} from '#middleware/security';
import { TEST_CARDS, checkNewCard, checkCvv, checkExpiry, testCardByFingerprint } from '#services/payment-cards';
import { notifyReceipt } from '#services/receipt-mail.service';
import { sendPaymentCode, isCodeValid } from '#services/otp.service';

const WALLETS = ['apple', 'google', 'paypal'];
const METHODS = ['card', ...WALLETS, 'cod', 'qr_payme', 'qr_click'];
const OTP_TTL_MS = 5 * 60_000;
const RESEND_MS = 30_000;
const PROCESSING_MS = 2500;
const SQL_ERRORS: Record<string, number> = { PY001: 404, PY002: 409 };

const rpc = async (fn: string, args: Record<string, unknown>): Promise<Row> => {
    const { data, error } = await supabase.rpc(fn, args);
    if (error) {
        const status = SQL_ERRORS[error.code];
        if (status) throw new HttpError(status, error.message);
        throw error;
    }
    return data as Row;
};

const loadTxn = async (userId: string, id: string): Promise<Row> => {
    const txn = isUuid(id)
        ? (unwrap(await supabase.from('payment_transactions').select('*').eq('id', id).eq('userId', userId).maybeSingle()) as Row | null)
        : null;
    if (!txn) throw new HttpError(404, 'Payment not found');
    return txn;
};

const toApi = (txn: Row): Row => ({
    id: txn.id,
    orderId: txn.orderId,
    method: txn.method,
    brand: txn.brand,
    cardLast4: txn.cardLast4,
    amount: Number(txn.amount),
    currency: txn.currency,
    status: txn.status,
    failureCode: txn.failureCode,
    created_at: txn.created_at,
    ...(txn.status === 'requires_action' && {
        attemptsLeft: 3 - txn.otpAttempts,
        expires_at: txn.otp_expires_at,
        resend_at: new Date(new Date(txn.otp_sent_at).getTime() + RESEND_MS).toISOString(),
    }),
    ...(txn.status === 'pending' && String(txn.method).startsWith('qr_') && {
        qr: `noir-test://${txn.method.slice(3)}/pay?tx=${txn.id}&amount=${txn.amount}`,
    }),
});

const readCard = async (userId: string, body: Row) => {
    if (body.savedPaymentId === undefined) {
        if (!isPlainObject(body.card)) throw new HttpError(400, 'Card data is required');
        return { ...checkNewCard(body.card), savedId: null };
    }

    const saved = isUuid(body.savedPaymentId)
        ? (unwrap(
            await supabase.from('payments').select('id, cardFingerprint, expiryDate')
                .eq('id', body.savedPaymentId).eq('userId', userId).eq('paymentMethod', 'card').maybeSingle(),
        ) as Row | null)
        : null;
    if (!saved) throw new HttpError(404, 'Saved card not found');
    checkCvv(body.cvv);
    checkExpiry(saved.expiryDate);
    return { ...testCardByFingerprint(saved.cardFingerprint), savedId: saved.id as string };
};

export const checkoutController = {
    getTestCards: handle('Failed to get test cards', async (_req, res) => {
        res.json(TEST_CARDS);
    }),

    pay: handle('Payment failed', async (req, res) => {
        const user = requireUser(req);
        rateLimit(`pay:${user.id}`, 20, 10 * 60_000);

        const body: Row = isPlainObject(req.body) ? req.body : {};
        const { orderId, paymentMethod, idempotencyKey } = body;
        if (
            !isUuid(orderId) || !METHODS.includes(paymentMethod) ||
            typeof idempotencyKey !== 'string' || !idempotencyKey || idempotencyKey.length > 100
        ) {
            throw new HttpError(400, 'Invalid payment data');
        }

        const card = paymentMethod === 'card' ? await readCard(user.id, body) : null;

        const { created, transaction } = await rpc('payment_start', {
            p_user: user.id,
            p_order: orderId,
            p_key: idempotencyKey,
            p_method: paymentMethod,
            p_brand: card?.brand ?? null,
            p_last4: card?.last4 ?? null,
            p_saved: card?.savedId ?? null,
        });

        // повтор с тем же ключом: ничего не списываем, отдаём уже созданный платёж
        if (!created || !card) {
            res.status(created ? 201 : 200).json(toApi(transaction));
            return;
        }

        await sleep(PROCESSING_MS); // имитация ответа банка

        let txn: Row;
        let sentTo: string | undefined;
        if (card.scenario === '3ds') {
            const now = Date.now();
            unwrap(
                await supabase.from('payment_transactions').update({
                    status: 'requires_action',
                    otp_sent_at: new Date(now).toISOString(),
                    otp_expires_at: new Date(now + OTP_TTL_MS).toISOString(),
                    updated_at: new Date(now).toISOString(),
                }).eq('id', transaction.id).eq('status', 'pending'),
            );
            txn = await loadTxn(user.id, transaction.id);
            sentTo = await sendPaymentCode(txn); // при ошибке можно нажать «отправить ещё раз»
        } else {
            txn = await rpc('payment_finish', {
                p_txn: transaction.id,
                p_success: card.scenario === 'success',
                p_code: card.scenario === 'success' ? null : card.scenario,
            });
            if (txn.status === 'succeeded') notifyReceipt(txn);
        }

        res.status(201).json({ ...toApi(txn), sentTo });
    }),

    getTransaction: handle('Failed to get the payment', async (req, res) => {
        res.json(toApi(await loadTxn(requireUser(req).id, param(req, 'id'))));
    }),

    confirm: handle('Failed to confirm the payment', async (req, res) => {
        const user = requireUser(req);
        const before = await loadTxn(user.id, param(req, 'id'));
        const code = isPlainObject(req.body) ? req.body.code : undefined;
        if (typeof code !== 'string') throw new HttpError(400, 'Enter the code', { code: 'Enter the code' });

        const txn = await rpc('payment_confirm_otp', { p_txn: before.id, p_user: user.id, p_ok: isCodeValid(before, code) });
        if (before.status === 'requires_action' && txn.status === 'succeeded') notifyReceipt(txn);
        res.json(toApi(txn));
    }),

    resend: handle('Failed to resend the code', async (req, res) => {
        const user = requireUser(req);
        const { id } = await loadTxn(user.id, param(req, 'id'));
        const now = Date.now();

        const txn = unwrap(
            await supabase.from('payment_transactions').update({
                otp_sent_at: new Date(now).toISOString(),
                otp_expires_at: new Date(now + OTP_TTL_MS).toISOString(),
            })
                .eq('id', id).eq('status', 'requires_action')
                .lte('otp_sent_at', new Date(now - RESEND_MS).toISOString())
                .select('*').maybeSingle(),
        ) as Row | null;
        if (!txn) throw new HttpError(429, 'The code cannot be resent yet');
        res.json({ ...toApi(txn), sentTo: await sendPaymentCode(txn) });
    }),

    // имитация: пользователь «отсканировал QR и оплатил»
    confirmQr: handle('Failed to confirm the QR payment', async (req, res) => {
        const before = await loadTxn(requireUser(req).id, param(req, 'id'));
        if (!String(before.method).startsWith('qr_')) throw new HttpError(400, 'Not a QR payment');

        const txn = await rpc('payment_finish', { p_txn: before.id, p_success: true, p_code: null });
        if (before.status === 'pending' && txn.status === 'succeeded') notifyReceipt(txn);
        res.json(toApi(txn));
    }),

    getReceipt: handle('Failed to get the receipt', async (req, res) => {
        const user = requireUser(req);
        const orderId = param(req, 'orderId');
        const order = isUuid(orderId)
            ? (unwrap(
                await supabase.from('orders')
                    .select('id, orderTotal, delivery, paymentStatus, paid_at, created_at, orderItems:order_items(title, price, quantity, total_price, status)')
                    .eq('id', orderId).eq('userId', user.id).maybeSingle(),
            ) as Row | null)
            : null;
        if (!order) throw new HttpError(404, 'Order not found');

        const rows: Row[] = unwrap(
            await supabase.from('payment_transactions').select('*')
                .eq('orderId', orderId).in('status', ['succeeded', 'pending'])
                .order('created_at', { ascending: false }).limit(1),
        );
        res.json({ order, payment: rows[0] ? toApi(rows[0]) : null });
    }),
};