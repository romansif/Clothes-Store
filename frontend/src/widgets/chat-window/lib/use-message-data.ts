import { useQuery } from "@tanstack/vue-query";
import { computed } from "vue";
import { getMessages } from "@/widgets/chat-window";
import { useConversationId } from "@/entities/conversation";

export const useMessageData = () => {
    const conversationId = useConversationId()

    const {
        data: messages,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useQuery({
        queryKey: computed(() => ["messages", conversationId.value]),

        queryFn: () => {
            if (!conversationId.value) {
                throw new Error("Пользователь не зарегистрирован");
            }

            return getMessages(conversationId.value);
        },

        enabled: computed(() => Boolean(conversationId.value)),
    });

    return {
        messages: computed(() => messages.value ?? []),
        isLoading,
        isFetching,
        isError,
        refetch,
    };
}