import type { Product } from "@/shared/model";

export interface ConversationParty {
    id: string
    name: string
    surName: string
    companyName: string | null
    avatarUrl: string
    role: "Buyer" | "Seller"
}

export interface ConversationType {
    id: string
    buyerId: string
    sellerId: string
    productId: string
    orderId: string
    lastMessageBody: string
    lastSenderId: string
    lastMessageAt: string
    created_at: string
    date_last_message_at: string
    time_last_message_at: string
    interlocutor: ConversationParty
    product: Product
    unreadCount?: number
}