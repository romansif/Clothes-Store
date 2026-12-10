import { ref } from "vue";

import type { AuthPassword } from "@/shared/model";

export const showPassword = ref<AuthPassword>({
  password: false,
});
