import { computed } from "vue";

import { useLoginFormStore } from "@/entities/login";

export const useLoginErrorMessage = computed(() => {
  const store = useLoginFormStore();

  return store.form.email || store.form.password;
});
