import { supabase } from '#db/supabase.ts';
import { unwrap } from '#db/query.ts';
import type { Row } from '#middleware/security';
import { sendMail } from './mail.service';
import { escapeHtml, mailLayout } from "./otp.service";

const receiptDetails = (txn: Row): string => {
    const card = `${escapeHtml(txn.brand ?? txn.method)}${txn.cardLast4 ? ` ···· ${escapeHtml(txn.cardLast4)}` : ''}`;
    const amount = Number(txn.amount);

    return `
      <div style="padding:18px;background:#1a1a1a;border:1px solid #333333;border-radius:8px;">
        <div style="padding:0 0 12px;border-bottom:1px solid #333333;">
          <div style="font-size:11px;color:#777777;text-transform:uppercase;letter-spacing:1px;">Номер заказа</div>
          <div style="margin-top:5px;font-size:14px;color:#ffffff;">${escapeHtml(txn.orderId)}</div>
        </div>
        <div style="padding:12px 0;border-bottom:1px solid #333333;">
          <div style="font-size:11px;color:#777777;text-transform:uppercase;letter-spacing:1px;">Номер платежа</div>
          <div style="margin-top:5px;font-size:14px;color:#ffffff;">${escapeHtml(txn.id)}</div>
        </div>
        <div style="padding:12px 0;border-bottom:1px solid #333333;">
          <div style="font-size:11px;color:#777777;text-transform:uppercase;letter-spacing:1px;">Способ оплаты</div>
          <div style="margin-top:5px;font-size:14px;color:#ffffff;">${card}</div>
        </div>
        <div style="padding-top:14px;">
          <div style="font-size:11px;color:#888888;text-transform:uppercase;letter-spacing:1px;">Итого оплачено</div>
          <div style="margin-top:6px;font-size:24px;font-weight:700;color:#ffffff;">$ ${escapeHtml(amount.toFixed(2))}</div>
        </div>
      </div>
      <p style="margin:18px 0 0;padding:12px 14px;background:#191919;border-left:3px solid #777777;border-radius:4px;color:#999999;font-size:12px;line-height:1.6;">
        Это тестовый платёж — реальные деньги не списывались.
      </p>`;
};

export const notifyReceipt = (txn: Row): void => {
    void (async () => {
        const user = unwrap(
            await supabase.from('users').select('email').eq('id', txn.userId).maybeSingle(),
        ) as Row | null;
        if (!user?.email) return;

        await sendMail(
            user.email,
            `Чек по заказу ${String(txn.orderId).slice(0, 8)} — THE NOIR`,
            mailLayout(
                'Оплата получена',
                'Спасибо за покупку! Ваш платёж успешно обработан. Детали операции указаны ниже.',
                receiptDetails(txn),
            ),
        );
    })().catch((err) => console.error('[receipt] mail failed:', err));
};