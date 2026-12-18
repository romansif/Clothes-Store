import { computed } from "vue";

import { useLoginFormStore } from "@/entities/login";

const store = useLoginFormStore()

export const useLoginErrorMessage = computed(() => {
  return store.form.email || store.form.password;
});
