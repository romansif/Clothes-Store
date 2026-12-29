import crypto from 'node:crypto';
import { CARD_FINGERPRINT_KEY } from '#config/auth.config';
import { supabase } from '#db/supabase.ts';
import { unwrap } from '#db/query.ts';
import { type Row, HttpError } from '#middleware/security';
import { sendMail } from './mail.service';

// в базе храним только хэш, привязанный к конкретному платежу
export const hashCode = (txnId: string, code: string): string =>
    crypto.createHmac('sha256', CARD_FINGERPRINT_KEY).update(`otp:${txnId}:${code}`).digest('hex');

export const isCodeValid = (txn: Row, code: string): boolean => {
    if (typeof txn.otpHash !== 'string' || !/^[a-f0-9]{64}$/i.test(txn.otpHash)) return false;

    const storedHash = Buffer.from(txn.otpHash, 'hex');
    const inputHash = Buffer.from(hashCode(String(txn.id), code), 'hex');

    return crypto.timingSafeEqual(storedHash, inputHash);
};

export const escapeHtml = (value: unknown): string =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export const mailLayout = (heading: string, intro: string, body: string): string => `
  <div style="margin:0;padding:40px 15px;background:#0a0a0a;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
    <div style="max-width:560px;margin:0 auto;background:#111111;border:1px solid #252525;border-radius:12px;overflow:hidden;">
      <div style="padding:28px 30px;text-align:center;border-bottom:1px solid #252525;">
        <h1 style="margin:0;font-size:24px;letter-spacing:7px;font-weight:700;color:#ffffff;">THE NOIR</h1>
      </div>
      <div style="padding:32px 30px;">
        <h2 style="margin:0 0 14px;font-size:22px;font-weight:600;color:#ffffff;">${escapeHtml(heading)}</h2>
        <p style="margin:0 0 24px;color:#b5b5b5;font-size:14px;line-height:1.7;">${escapeHtml(intro)}</p>
        ${body}
      </div>
      <div style="padding:20px 30px;border-top:1px solid #252525;text-align:center;">
        <p style="margin:0;color:#555555;font-size:10px;">
          © ${new Date().getFullYear()} THE NOIR. Это автоматическое сообщение, отвечать на него не нужно.
        </p>
      </div>
    </div>
  </div>`;

export const paymentCodeBlock = (amount: number, code: string): string => `
  <div style="padding:24px 18px;background:#1a1a1a;border:1px solid #333333;border-radius:8px;text-align:center;">
    <div style="font-size:11px;color:#888888;text-transform:uppercase;letter-spacing:2px;">Ваш код подтверждения</div>
    <div style="margin-top:14px;font-size:32px;font-weight:700;letter-spacing:9px;color:#ffffff;">${escapeHtml(code)}</div>
    <div style="margin-top:14px;font-size:12px;color:#777777;">Код действует 5 минут</div>
  </div>
  <div style="margin-top:18px;padding:16px;background:#1a1a1a;border:1px solid #333333;border-radius:8px;">
    <div style="font-size:11px;color:#888888;text-transform:uppercase;letter-spacing:1px;">Сумма платежа</div>
    <div style="margin-top:6px;font-size:22px;font-weight:700;color:#ffffff;">$ ${escapeHtml(amount.toFixed(2))}</div>
  </div>
  <p style="margin:18px 0 0;padding:12px 14px;background:#191919;border-left:3px solid #777777;border-radius:4px;color:#999999;font-size:12px;line-height:1.6;">
    Это тестовый платёж — реальные деньги не списываются. Никому не сообщайте этот код.
  </p>`;

// создаёт новый код, отправляет на почту и возвращает замаскированный адрес
export const sendPaymentCode = async (txn: Row): Promise<string> => {
    const user = unwrap(await supabase.from('users').select('email').eq('id', txn.userId).maybeSingle()) as Row | null;
    if (!user?.email) throw new HttpError(400, 'Add an email to your account');

    const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
    unwrap(
        await supabase.from('payment_transactions').update({ otpHash: hashCode(String(txn.id), code) }).eq('id', txn.id),
    );

    // без ключа Brevo письмо не уйдёт: при разработке показываем код в консоли
    if (!process.env.BREVO_API_KEY && process.env.NODE_ENV !== 'production') console.log('[otp]', code);

    try {
        await sendMail(
            user.email,
            'Код подтверждения оплаты — THE NOIR',
            mailLayout(
                'Подтвердите оплату',
                'Для завершения оплаты введите код подтверждения, указанный ниже.',
                paymentCodeBlock(Number(txn.amount) || 0, code),
            ),
        );
    } catch (err) {
        console.error('[otp] mail failed:', err);
        throw new HttpError(502, 'Could not send the code. Try again');
    }

    return String(user.email).replace(/^(.).*(@.*)$/, '$1***$2');
};
