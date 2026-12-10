import { computed } from "vue";
import { useConversationId } from "@/shared/lib";
import type { ConversationType } from "@/entities/conversation";

export const conversationLi = `flex flex-col p-5 border-b border-[#A3A3A3] transition duration-500`;

export const conversationSelected = `bg-[#FAF9F0] border-l-6 border-black`;

export const useConversation = (conversation: ConversationType) => {
    const conversationId = useConversationId();

    return computed(() => [conversationLi, conversation.id === conversationId.value ? conversationSelected : ""]);
};
