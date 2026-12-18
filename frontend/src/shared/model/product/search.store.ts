import { computed, ref } from "vue";
import { refDebounced } from "@vueuse/core";
import { defineStore } from "pinia";

export const useSearchProductStore = defineStore("searchProduct", () => {
  const form = ref("");

  const reset = () => {
    form.value = "";
  };

  const search = computed(() => form.value);
  const debouncedSearch = refDebounced(search, 700);

  const activeSearch = computed(() => (form.value.trim() ? debouncedSearch.value.trim() : ""));

  return {
    form,
    reset,
    activeSearch,
  };
});
