import { computed } from "vue";
import { useRoute } from "vue-router";
import { conversationLi, conversationSelected } from "@/entities/conversation";
import type { ConversationType } from "@/entities/conversation";

export const useConversationId = () => {
    const route = useRoute();

    return computed(() => {
        const id = route.params.id;
        return typeof id === "string" ? id : null;
    });
};

export const useConversation = (conversation: ConversationType) => {
    const conversationId = useConversationId();

    return computed(() => [
        conversationLi,
        conversation.id === conversationId.value ? conversationSelected : ''
    ])
}