import { handler } from "@/shared/api";
import type { ConversationType } from "@/entities/conversation";

export const getConversations = async () => {
    return await handler<ConversationType[]>("/conversations", {
        method: "GET"
    })
}