import { useQuery } from "@tanstack/vue-query";
import { computed } from "vue";

import { getMessages } from "@/widgets/chat-window";
import { useConversationId } from "@/entities/conversation";

export const useMessageData = () => {
    const conversationId = useConversationId();

    const {
        data,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useQuery({
        queryKey: computed(() => ["messages", conversationId.value]),

        queryFn: () => {
            if (!conversationId.value) {
                throw new Error("Не выбран диалог");
            }

            return getMessages(conversationId.value);
        },

        enabled: computed(() => Boolean(conversationId.value)),
    });

    return {
        messages: computed(() => data.value?.messages ?? []),
        hasMore: computed(() => data.value?.hasMore ?? false),
        isLoading,
        isFetching,
        isError,
        refetch,
    };
};