import { supabase } from '#db/supabase.ts';
import { unwrap, isUuid } from '#db/query.ts';
import {
    type Row, HttpError, handle, param, requireUser, rateLimit, isPlainObject,
    getUploadedFiles, assertImages, removeUploadedFiles,
} from '#middleware/security';
import { formatOrderDate, formatOrderTime } from "#db/dates";
import { sendMail } from "#services/mail.service";

const MAX_MESSAGE_LENGTH = 2000;
const PAGE_DEFAULT = 30;
const PAGE_MAX = 50;
const MESSAGE_IMAGES_DIR = 'uploads/messages/';
const UNIQUE_VIOLATION = '23505';

const PUBLIC_USER_FIELDS = 'id, name, surName, companyName, avatarUrl, role';

type AuthUser = ReturnType<typeof requireUser>;

const notFound = () => new HttpError(404, 'Conversation not found');

// Чужой диалог выглядит как несуществующий, как и заказы
const loadConversation = async (user: AuthUser, id: string): Promise<Row> => {
    if (!isUuid(id)) throw notFound();

    const conversation = unwrap(
        await supabase.from('conversations').select('*')
            .eq('id', id)
            .or(`buyerId.eq.${user.id},sellerId.eq.${user.id}`)
            .maybeSingle(),
    ) as Row | null;

    if (!conversation) throw notFound();
    return conversation;
};

const findConversation = async (buyerId: string, sellerId: string, productId: string): Promise<Row | null> =>
    unwrap(
        await supabase.from('conversations').select('*')
            .eq('buyerId', buyerId).eq('sellerId', sellerId).eq('productId', productId)
            .maybeSingle(),
    ) as Row | null;

// Добавляем собеседника и товар: без них шапке чата и списку нечего показывать
const withParties = async (conversations: Row[], userId: string): Promise<Row[]> => {
    const otherIds = [...new Set(conversations.map((c) => (c.buyerId === userId ? c.sellerId : c.buyerId)))];
    const productIds = [...new Set(conversations.map((c) => c.productId).filter(isUuid))];

    const [users, products] = await Promise.all([
        otherIds.length
            ? supabase.from('users').select(PUBLIC_USER_FIELDS).in('id', otherIds)
            : { data: [], error: null },
        productIds.length
            ? supabase.from('products').select('id, title, price, images').in('id', productIds)
            : { data: [], error: null },
    ]);

    const userById = new Map((unwrap(users) as Row[]).map((u) => [u.id, u]));
    const productById = new Map((unwrap(products) as Row[]).map((p) => [p.id, p]));

    return conversations.map((c) => {
        const otherId = c.buyerId === userId ? c.sellerId : c.buyerId;
        return {
            ...c,
            interlocutor: userById.get(otherId) ?? { id: otherId },
            product: productById.get(c.productId) ?? null,
        };
    });
};

const unreadCounts = async (conversationIds: string[], userId: string): Promise<Map<string, number>> => {
    const counts = new Map<string, number>();
    if (!conversationIds.length) return counts;

    const unread: Row[] = unwrap(
        await supabase.from('messages').select('conversationId')
            .in('conversationId', conversationIds)
            .neq('senderId', userId)
            .is('read_at', null),
    );

    for (const message of unread) {
        counts.set(message.conversationId, (counts.get(message.conversationId) ?? 0) + 1);
    }
    return counts;
};

const escapeHtml = (value: unknown): string =>
    String(value ?? '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');


const notifyNewMessage = async (conversation: Row, sender: AuthUser, text: string): Promise<void> => {
    const unreadFromSender = unwrap(
        await supabase.from('messages').select('id')
            .eq('conversationId', conversation.id)
            .eq('senderId', sender.id)
            .is('read_at', null),
    ) as Row[];
    if (unreadFromSender.length > 1) return; // уже предупреждали

    const recipientId = conversation.buyerId === sender.id ? conversation.sellerId : conversation.buyerId;

    const users = unwrap(
        await supabase.from('users').select('id, name, email').in('id', [recipientId, sender.id]),
    ) as Row[];
    const recipient = users.find((u) => u.id === recipientId);
    const from = users.find((u) => u.id === sender.id);
    if (!recipient || typeof recipient.email !== 'string' || !recipient.email) return;

    const base = (process.env.FRONTEND_URL ?? '').split(',')[0]?.trim().replace(/\/+$/, '');
    const link = `${base}/conversation/${conversation.id}`;

    await sendMail(
        recipient.email,
        `Новое сообщение от ${from?.name ?? 'пользователя'} — THE NOIR`,
        `
    <div style="margin:0;padding:40px 15px;background:#f4f4f2;font-family:Arial,sans-serif">
      <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden">

        <!-- Header -->
        <div style="padding:28px 32px;background:#111111;text-align:center">
          <h1 style="margin:0;color:#ffffff;font-size:25px;letter-spacing:7px;font-weight:500">
            THE NOIR
          </h1>
          <p style="margin:10px 0 0;color:#999999;font-size:10px;letter-spacing:3px">
            PRIVATE MESSAGES
          </p>
        </div>

        <!-- Content -->
        <div style="padding:36px 32px">
          <p style="margin:0 0 10px;color:#999999;font-size:11px;letter-spacing:2px;text-transform:uppercase">
            У вас новое сообщение
          </p>

          <h2 style="margin:0 0 24px;color:#111111;font-size:24px;font-weight:500">
            Кто-то хочет с вами связаться.
          </h2>

          <div style="margin-bottom:24px;padding:20px;background:#f6f6f4;border-radius:8px">
            <p style="margin:0 0 12px;color:#777777;font-size:13px">
              Отправитель
            </p>
            <p style="margin:0 0 18px;color:#111111;font-size:16px;font-weight:600">
              ${escapeHtml(from?.name ?? 'Пользователь')}
            </p>

            <div style="height:1px;background:#e5e5e2;margin-bottom:18px"></div>

            <p style="margin:0;color:#333333;font-size:14px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere">
              ${escapeHtml(text || 'Фото или товар')}
            </p>
          </div>

          <div style="text-align:center;margin:30px 0">
            <a href="${escapeHtml(link)}"
               style="display:inline-block;padding:15px 32px;background:#111111;color:#ffffff;text-decoration:none;font-size:12px;letter-spacing:2px;border-radius:4px">
              ОТКРЫТЬ ДИАЛОГ
            </a>
          </div>

          <p style="margin:0;color:#999999;font-size:12px;line-height:1.6;text-align:center">
            Вы получили это письмо, потому что вам отправили сообщение на THE NOIR.
          </p>
        </div>

        <!-- Footer -->
        <div style="padding:20px 32px;background:#f6f6f4;text-align:center">
          <p style="margin:0;color:#999999;font-size:10px;letter-spacing:2px">
            THE NOIR © ${new Date().getFullYear()}
          </p>
        </div>

      </div>
    </div>
    `,
    );
};

export const conversationController = {
    getConversations: handle('Failed to get the conversations', async (req, res) => {
        const user = requireUser(req);

        const search = String(req.query.search ?? '')
            .slice(0, 100)
            .replace(/[^\p{L}\p{N}\s.-]/gu, '')
            .trim()
            .toLowerCase();

        const conversations: Row[] = unwrap(
            await supabase.from('conversations').select('*')
                .or(`buyerId.eq.${user.id},sellerId.eq.${user.id}`)
                .order('last_message_at', { ascending: false }),
        );

        let rows: Row[] = await withParties(conversations, user.id);

        if (search) {
            rows = rows.filter((c) => {
                const who = c.interlocutor ?? {};
                const haystack = [
                    who.name,
                    who.surName,
                    who.companyName,
                    c.product?.title,
                    c.lastMessageBody,
                ]
                    .filter(Boolean)
                    .join(' ')
                    .toLowerCase();

                return haystack.includes(search);
            });
        }

        const unread = await unreadCounts(rows.map((c) => c.id), user.id);

        res.json(rows.map((c) => ({ ...c, unreadCount: unread.get(c.id) ?? 0 })));
    }),

    getFilteredConversations: handle('Failed to get the filtered conversations', async (req, res) => {
        const user = requireUser(req);

        const filter = param(req, 'filter').toUpperCase();
        if (!['ALL', 'UNREAD', 'ORDERS'].includes(filter)) {
            throw new HttpError(400, 'Invalid filter', { filter: 'Invalid filter' });
        }

        let query = supabase.from('conversations').select('*')
            .or(`buyerId.eq.${user.id},sellerId.eq.${user.id}`)
            .order('last_message_at', { ascending: false });

        if (filter === 'ORDERS') query = query.not('orderId', 'is', null);

        const conversations: Row[] = unwrap(await query);

        const [rows, unread] = await Promise.all([
            withParties(conversations, user.id),
            unreadCounts(conversations.map((c) => c.id), user.id),
        ]);

        const result = rows.map((c) => ({ ...c, unreadCount: unread.get(c.id) ?? 0 }));

        res.json(filter === 'UNREAD' ? result.filter((c) => c.unreadCount > 0) : result);
    }),

    getUnreadCount: handle('Failed to get the unread count', async (req, res) => {
        const user = requireUser(req);

        const conversations: Row[] = unwrap(
            await supabase.from('conversations').select('id')
                .or(`buyerId.eq.${user.id},sellerId.eq.${user.id}`),
        );

        const unread = await unreadCounts(conversations.map((c) => c.id), user.id);
        const count = [...unread.values()].reduce((sum, n) => sum + n, 0);

        res.json({ count });
    }),

    getConversation: handle('Failed to get the conversation', async (req, res) => {
        const user = requireUser(req);
        const conversation = await loadConversation(user, param(req, 'id'));

        const [row] = await withParties([conversation], user.id);
        res.json(row);
    }),

    // POST /conversations { productId, orderId? } — «Написать продавцу», только покупатель
    createConversation: handle('Failed to create the conversation', async (req, res) => {
        const user = requireUser(req);
        rateLimit(`conversation:${user.id}`, 20, 60 * 60 * 1000);

        const account = unwrap(
            await supabase.from('users').select('id, role').eq('id', user.id).maybeSingle(),
        ) as Row | null;
        if (!account || account.role !== 'Buyer') {
            throw new HttpError(403, 'Only buyers can start a conversation');
        }

        const body = isPlainObject(req.body) ? req.body : {};
        const { productId, orderId } = body;

        if (!isUuid(productId)) {
            throw new HttpError(400, 'productId is required', { productId: 'productId is required' });
        }

        const product = unwrap(
            await supabase.from('products').select('id, userId').eq('id', productId).maybeSingle(),
        ) as Row | null;
        if (!product) throw new HttpError(404, 'Product not found');

        if (product.userId === user.id) {
            throw new HttpError(400, 'You cannot message yourself');
        }

        // orderId необязателен, но если он есть, заказ должен быть своим
        let linkedOrderId: string | null = null;
        if (orderId !== undefined && orderId !== null) {
            if (!isUuid(orderId)) throw new HttpError(400, 'Invalid orderId', { orderId: 'Invalid orderId' });

            const order = unwrap(
                await supabase.from('orders').select('id').eq('id', orderId).eq('userId', user.id).maybeSingle(),
            );
            if (!order) throw new HttpError(404, 'Order not found');
            linkedOrderId = orderId;
        }

        const reply = async (conversation: Row, status: number) => {
            const [row] = await withParties([conversation], user.id);
            res.status(status).json(row);
        };

        const existing = await findConversation(user.id, product.userId, productId);
        if (existing) {
            await reply(existing, 200);
            return;
        }

        const { data, error } = await supabase.from('conversations')
            .insert({ buyerId: user.id, sellerId: product.userId, productId, orderId: linkedOrderId })
            .select().single();

        if (error?.code === UNIQUE_VIOLATION) {
            const again = await findConversation(user.id, product.userId, productId);
            if (again) {
                await reply(again, 200);
                return;
            }
        }
        if (error) throw error;

        await reply(data, 201);
    }),

    // GET /conversations/:id/messages?before=<ISO>&limit=30 — от старых к новым
    getMessages: handle('Failed to get the messages', async (req, res) => {
        const user = requireUser(req);
        const conversation = await loadConversation(user, param(req, 'id'));

        const limit = Math.min(Math.max(Math.trunc(Number(req.query.limit)) || PAGE_DEFAULT, 1), PAGE_MAX);

        let query = supabase.from('messages').select('*')
            .eq('conversationId', conversation.id)
            .order('created_at', { ascending: false })
            .order('id', { ascending: true })
            .limit(limit + 1); // лишняя строка нужна, чтобы узнать, есть ли ещё ранние

        if (typeof req.query.before === 'string') {
            const before = new Date(req.query.before);
            if (Number.isNaN(before.getTime())) throw new HttpError(400, 'Invalid before value');
            query = query.lt('created_at', before.toISOString());
        }

        const rows: Row[] = unwrap(await query);
        const hasMore = rows.length > limit;

        res.json({ messages: rows.slice(0, limit).reverse(), hasMore });
    }),

    // POST /conversations/:id/messages — multipart: body, images (до 5 фото)
    sendMessage: handle('Failed to send the message', async (req, res) => {
        const files = getUploadedFiles(req);

        try {
            const user = requireUser(req);
            rateLimit(`message:${user.id}`, 30, 60 * 1000);

            const conversation = await loadConversation(user, param(req, 'id'));

            assertImages(files);

            const input = isPlainObject(req.body) ? req.body : {};
            const text = typeof input.body === 'string' ? input.body.trim() : '';

            if (text.length > MAX_MESSAGE_LENGTH) {
                throw new HttpError(400, 'Message is too long', {
                    body: `Message must be at most ${MAX_MESSAGE_LENGTH} characters`,
                });
            }
            if (!text && files.length === 0) {
                throw new HttpError(400, 'Message is empty', { body: 'Message is empty' });
            }

            const now = new Date();

            const message = unwrap(
                await supabase.from('messages').insert({
                    conversationId: conversation.id,
                    senderId: user.id,
                    body: text,
                    images: files.map((file) => `${MESSAGE_IMAGES_DIR}${file.filename}`),
                    date_created_at: formatOrderDate(now),
                    time_created_at: formatOrderTime(now),
                }).select().single(),
            );

            unwrap(
                await supabase.from('conversations').update({
                    lastMessageBody: text,
                    lastSenderId: user.id,
                    last_message_at: message.created_at,
                    date_last_message_at: formatOrderDate(now),
                    time_last_message_at: formatOrderTime(now),
                }).eq('id', conversation.id),
            );

            void notifyNewMessage(conversation, user, text)
                .catch((err) => console.error('[chat-mail] failed:', err));

            res.status(201).json(message);
        } catch (error) {
            removeUploadedFiles(files);
            throw error;
        }
    }),

    // PATCH /conversations/:id/read — помечаем прочитанными сообщения собеседника
    markRead: handle('Failed to mark the messages as read', async (req, res) => {
        const user = requireUser(req);
        const conversation = await loadConversation(user, param(req, 'id'));

        unwrap(
            await supabase.from('messages')
                .update({ read_at: new Date().toISOString() })
                .eq('conversationId', conversation.id)
                .neq('senderId', user.id)
                .is('read_at', null),
        );

        res.json({ ok: true });
    }),
};