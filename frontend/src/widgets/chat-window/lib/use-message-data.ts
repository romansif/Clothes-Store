import { useQuery } from "@tanstack/vue-query";
import { computed, watch } from "vue";
import { useUserData } from "@/shared/lib";
import { getMessages } from "@/widgets/chat-window";
import { useConversationId } from "@/entities/conversation";
import { useReadMessages } from "@/widgets/chat-window/lib/use-read-messages";

export const useMessageData = () => {
    const conversationId = useConversationId();
    const { readMessage } = useReadMessages(conversationId)
    const { user } = useUserData()

    const {
        data,
        isPending,
        isError,
        refetch,
    } = useQuery({
        queryKey: computed(() => ["messages", conversationId.value]),

        queryFn: () => {
            if (!conversationId.value) {
                throw new Error("Не выбран диалог");
            }

            readMessage()

            return getMessages(conversationId.value);
        },

        enabled: computed(() => Boolean(conversationId.value)),
    });

    const messages = computed(() => data.value?.messages ?? []);

    const hasUnread = computed(() =>
        messages.value.some((m) => m.senderId !== user.value?.id && !m.readAt),
    );

    watch(hasUnread, (unread) => {
        if (unread && !isPending.value) readMessage();
    }, { immediate: true });

    return {
        messages,
        hasMore: computed(() => data.value?.hasMore ?? false),
        isPending,
        isError,
        refetch,
    };
};