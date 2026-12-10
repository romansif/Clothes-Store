import { ref } from "vue";

import type { SignSection } from "@/entities/login";

export const showSignSection = ref<SignSection>({
  signIn: false,
});

export const forgotPassword = ref<boolean>(false);

export const forgotPasswordStep = ref<string>("sendCode");
