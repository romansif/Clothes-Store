import type { ConversationType } from "@/entities/conversation";
import { handler } from "@/shared/api";

export const getConversations = async () => {
  return await handler<ConversationType[]>("/conversations", {
    method: "GET",
  });
};
