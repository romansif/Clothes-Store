import { computed } from "vue";

import { loginFormErrorMessages } from "@/entities/login";

export const useLoginErrorMessage = computed(() => {
  return loginFormErrorMessages.value.email || loginFormErrorMessages.value.password;
});
