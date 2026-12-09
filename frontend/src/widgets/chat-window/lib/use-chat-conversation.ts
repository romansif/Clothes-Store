import { useQuery } from "@tanstack/vue-query";
import { computed } from "vue";
import { useConversationId } from "@/entities/conversation";
import { getConversation } from "@/widgets/chat-window";

export const useChatConversation = () => {
    const conversationId = useConversationId();

    const {
        data: conversation,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useQuery({
        queryKey: computed(() => ["conversation", conversationId.value]),

        queryFn: () => {
            if(!conversationId.value) {
                throw new Error("Пользователь не зарегистрирован");
            }
            return getConversation(conversationId.value)
        },

        enabled: computed(() => Boolean(conversationId.value)),
    });

    return {
        conversation,
        isLoading,
        isFetching,
        isError,
        refetch,
    };
};
