import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { keepPreviousData, useQuery } from "@tanstack/vue-query";

import { useSearchConversationStore } from "@/widgets/conversation";
import type { ConversationType } from "@/entities/conversation";
import {handler, queryKeys} from "@/shared/api";

export const getFilteredConversations = async (filter: string) => {
  return await handler<ConversationType[]>(`/conversation/filtered/${filter}`, {
    method: "GET",
  });
};

export const getSearchedConversations = async (search: string) => {
  return await handler<ConversationType[]>(`/conversation?search=${encodeURIComponent(search)}`, {
    method: "GET",
  });
};

export const useConversationsSearch = (
    search: MaybeRefOrGetter<string>,
    filter: MaybeRefOrGetter<string>
) => {
  const term = computed(() => toValue(search).trim());
  const activeFilter = computed(() => toValue(filter));

  const {
    data: conversations,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.conversations, term.value ? "search" : activeFilter.value, term.value]),
    queryFn: () => (term.value ? getSearchedConversations(term.value) : getFilteredConversations(toValue(filter))),
    placeholderData: keepPreviousData,
  });

  return {
    conversations: computed(() => conversations.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useConversationsData = () => {
  const store = useSearchConversationStore();

  return useConversationsSearch(
      () => store.activeSearch,
      () => store.filter
  );
};
