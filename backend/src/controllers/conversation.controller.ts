import { supabase } from '#db/supabase.ts';
import { unwrap, isUuid } from '#db/query.ts';
import {
    type Row, HttpError, handle, param, requireUser, rateLimit, isPlainObject,
    getUploadedFiles, assertImages, removeUploadedFiles,
} from '#middleware/security';
import {formatOrderDate, formatOrderTime} from "#db/dates";

const MAX_MESSAGE_LENGTH = 2000;
const MAX_MESSAGE_IMAGES = 5;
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
            .is('readAt', null),
    );

    for (const message of unread) {
        counts.set(message.conversationId, (counts.get(message.conversationId) ?? 0) + 1);
    }
    return counts;
};

export const conversationController = {
    getConversations: handle('Failed to get the conversations', async (req, res) => {
        const user = requireUser(req);

        const conversations: Row[] = unwrap(
            await supabase.from('conversations').select('*')
                .or(`buyerId.eq.${user.id},sellerId.eq.${user.id}`)
                .order('lastMessageAt', { ascending: false }),
        );

        const [rows, unread] = await Promise.all([
            withParties(conversations, user.id),
            unreadCounts(conversations.map((c) => c.id), user.id),
        ]);

        res.json(rows.map((c) => ({ ...c, unreadCount: unread.get(c.id) ?? 0 })));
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

        const existing = await findConversation(user.id, product.userId, productId);
        if (existing) {
            res.json(existing);
            return;
        }

        const { data, error } = await supabase.from('conversations')
            .insert({ buyerId: user.id, sellerId: product.userId, productId, orderId: linkedOrderId })
            .select().single();

        // Два быстрых нажатия: сработал unique index, отдаём уже созданный диалог
        if (error?.code === UNIQUE_VIOLATION) {
            const again = await findConversation(user.id, product.userId, productId);
            if (again) {
                res.json(again);
                return;
            }
        }
        if (error) throw error;

        res.status(201).json(data);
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

            if (files.length > MAX_MESSAGE_IMAGES) {
                throw new HttpError(400, `At most ${MAX_MESSAGE_IMAGES} photos per message.`);
            }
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
                    date_last_message_at: formatOrderDate(now),
                    time_last_message_at: formatOrderTime(now),
                }).select().single(),
            );

            unwrap(
                await supabase.from('conversations').update({
                    lastMessageBody: text,
                    lastSenderId: user.id,
                    lastMessageAt: message.time_last_message_at,
                    date_last_message_at: formatOrderDate(now),
                    time_last_message_at: formatOrderTime(now),
                }).eq('id', conversation.id),
            );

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
                .update({ readAt: new Date().toISOString() })
                .eq('conversationId', conversation.id)
                .neq('senderId', user.id)
                .is('readAt', null),
        );

        res.json({ ok: true });
    }),
};

export default conversationController;