import { computed, type MaybeRefOrGetter, toValue } from "vue";
import { handler } from "@/shared/api";
import { useQuery } from "@tanstack/vue-query";
import type { ConversationType } from "@/entities/conversation";

export const getConversations = async () => {
  return await handler<ConversationType[]>("/conversations", {
    method: "GET",
  });
};

export const getSearchedConversation = async (search: string) => {
  return await handler<ConversationType[]>(`/conversations?search=${encodeURIComponent(search)}`, {
    method: 'GET'
  })
}

export const useConversationsData = (search: MaybeRefOrGetter<string> = "",) => {
  const term = computed(() => toValue(search).trim());

  const {
    data: conversations,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["conversations", term.value],

    queryFn: () => (term.value ? getSearchedConversation(term.value) : getConversations()),
  });

  return {
    conversations: computed(() => conversations.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};


