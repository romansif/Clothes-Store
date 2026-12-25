import { computed, ref } from "vue";
import { refDebounced } from "@vueuse/core";
import { defineStore } from "pinia";

export type ConversationFilter = "ALL" | "UNREAD" | "ORDERS";

export const useSearchConversationStore = defineStore("searchConversation", () => {
  const search = ref("");
  const filter = ref<ConversationFilter | string>("ALL");

  const debouncedSearch = refDebounced(search, 700);

  const activeSearch = computed(() => (search.value.trim() ? debouncedSearch.value.trim() : ""));

  const reset = () => {
    search.value = "";
  };

  return {
    search,
    filter,
    activeSearch,
    reset,
  };
});
