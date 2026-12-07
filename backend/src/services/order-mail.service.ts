import { supabase } from '#db/supabase.ts';
import { unwrap, isUuid } from '#db/query.ts';
import { type Row } from '#middleware/security';
import { sendMail } from './mail.service';

// Письма отправляем только на смену статуса вперёд (Convene — это «оформлен», он идёт отдельным письмом)
const STATUS_LABELS: Record<string, string> = {
    Congregate: 'Собирается',
    Sent: 'Отправлен',
    'En Route': 'В пути',
    Delivered: 'Доставлен',
    Cancelled: 'Отменён',
};

const STATUS_TEXT: Record<string, string> = {
    Congregate: 'Ваш заказ находится в сборке.',
    Sent: 'Ваш заказ передан в доставку и уже отправлен.',
    'En Route': 'Ваш заказ передан в доставку и уже в пути.',
    Delivered: 'Ваш заказ доставлен. Спасибо, что выбрали THE NOIR!',
    Cancelled: 'Заказ был отменён.',
};

// всё, что попадает в HTML письма (названия товаров вводят продавцы), экранируем
const escapeHtml = (value: unknown): string =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const layout = (heading: string, intro: string, body: string): string => `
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

const itemsRows = (items: Row[]): string =>
    items
        .map((item) => {
            const color = (item.color as { colorName?: string } | null)?.colorName;
            const details = [item.size && `Размер: ${item.size}`, color && `Цвет: ${color}`]
                .filter(Boolean)
                .join(' · ');

            return `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #252525;">
            <div style="font-size:14px;color:#ffffff;">${escapeHtml(item.title)}</div>
            <div style="margin-top:4px;font-size:12px;color:#888888;">${escapeHtml(details)}</div>
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #252525;text-align:right;white-space:nowrap;font-size:14px;color:#ffffff;">
            $ ${escapeHtml(item.price)} × ${escapeHtml(item.quantity)}
          </td>
        </tr>`;
        })
        .join('');

const itemsTable = (items: Row[]): string =>
    `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">${itemsRows(items)}</table>`;

const totalBlock = (order: Row): string => `
  <div style="margin-top:20px;padding:16px;background:#1a1a1a;border:1px solid #333333;border-radius:8px;">
    <div style="font-size:12px;color:#888888;">Заказ № ${escapeHtml(String(order.id).slice(0, 8))} · Доставка: ${escapeHtml(order.delivery)}</div>
    <div style="margin-top:8px;font-size:20px;font-weight:700;color:#ffffff;">Итого: $ ${escapeHtml(order.orderTotal)}</div>
  </div>`;

const loadForMail = async (orderId: string) => {
    if (!isUuid(orderId)) return null;

    const order = unwrap(
        await supabase
            .from('orders')
            .select('id, userId, delivery, orderTotal, orderItems:order_items(*)')
            .eq('id', orderId)
            .maybeSingle(),
    ) as Row | null;
    if (!order) return null;

    const buyer = unwrap(
        await supabase.from('users').select('email, name').eq('id', order.userId).maybeSingle(),
    ) as Row | null;
    if (!buyer || typeof buyer.email !== 'string' || !buyer.email) return null;

    return { order, buyer: buyer as { email: string; name?: string } };
};

const safely = (label: string, task: () => Promise<void>): void => {
    // письмо не должно ломать оформление заказа: ошибки только в лог
    void task().catch((err) => console.error(`[order-mail] ${label} failed:`, err));
};

export const notifyOrderCreated = (orderId: string): void =>
    safely('created', async () => {
        const data = await loadForMail(orderId);
        if (!data) return;

        const { order, buyer } = data;
        const items = (order.orderItems as Row[]) ?? [];

        await sendMail(
            buyer.email,
            `Заказ № ${String(order.id).slice(0, 8)} оформлен — THE NOIR`,
            layout(
                'Спасибо за заказ!',
                `${buyer.name ? `${buyer.name}, м` : 'М'}ы получили ваш заказ и скоро начнём его обработку.`,
                itemsTable(items) + totalBlock(order),
            ),
        );
    });

// itemId передаём, когда статус сменился у одной позиции
export const notifyOrderStatus = (orderId: string, status: string, itemId?: string): void => {
    if (!STATUS_LABELS[status]) return; // например, Convene: письмо не нужно

    safely(`status ${status}`, async () => {
        const data = await loadForMail(orderId);
        if (!data) return;

        const { order, buyer } = data;
        const all = (order.orderItems as Row[]) ?? [];
        const items = itemId ? all.filter((item) => item.id === itemId) : all;
        if (items.length === 0) return;

        await sendMail(
            buyer.email,
            `Заказ № ${String(order.id).slice(0, 8)}: ${STATUS_LABELS[status].toLowerCase()} — THE NOIR`,
            layout(
                `Статус: ${STATUS_LABELS[status]}`,
                itemId ? `Статус товара из вашего заказа изменился. ${STATUS_TEXT[status]}` : STATUS_TEXT[status],
                itemsTable(items) + totalBlock(order),
            ),
        );
    });
};