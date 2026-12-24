import { computed } from "vue";

import type { ConversationType } from "@/entities/conversation";
import { useConversationId } from "@/shared/lib";

export const baseConversation = `flex flex-col p-5 transition duration-500`;

export const conversationLi = `${baseConversation} border-b border-[#A3A3A3]`;

export const conversationSelected = `${baseConversation} bg-[#FAF9F0] border-l-6 border-[#722f37]`;

export const useConversation = (conversation: ConversationType) => {
  const conversationId = useConversationId();

  return computed(() => [conversation.id === conversationId.value ? conversationSelected : conversationLi]);
};
