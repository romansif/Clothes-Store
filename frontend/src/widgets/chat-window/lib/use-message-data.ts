import { computed, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { getMessages } from "@/widgets/chat-window";
import { useReadMessages } from "@/widgets/chat-window/lib/use-read-messages";
import { useConversationId, useUserData } from "@/shared/lib";
import { queryKeys } from "@/shared/api";

export const useMessageData = () => {
  const conversationId = useConversationId();
  const { readMessage } = useReadMessages(conversationId);
  const { user } = useUserData();

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: computed(() => [...queryKeys.orders, conversationId.value]),

    queryFn: () => {
      if (!conversationId.value) {
        throw new Error("Не выбран диалог");
      }

      readMessage();

      return getMessages(conversationId.value);
    },

    enabled: computed(() => Boolean(conversationId.value)),
  });

  const messages = computed(() => data.value?.messages ?? []);

  const hasUnread = computed(() => messages.value.some((m) => m.senderId !== user.value?.id && !m.readAt));

  watch(
    hasUnread,
    (unread) => {
      if (unread && !isPending.value) readMessage();
    },
    { immediate: true },
  );

  return {
    messages,
    hasMore: computed(() => data.value?.hasMore ?? false),
    isPending,
    isError,
    refetch,
  };
};
