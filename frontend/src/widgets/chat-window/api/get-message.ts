import type { ConversationType } from "@/entities/conversation";
import type { MessageType } from "@/entities/message";
import { handler } from "@/shared/api";

export const getMessages = async (id: string) => {
  return await handler<MessageType>(`/conversations/${id}/messages`, {
    method: "GET",
  });
};

export const getConversation = async (id: string) => {
  return await handler<ConversationType>(`/conversations/${id}`, {
    method: "GET",
  });
};
