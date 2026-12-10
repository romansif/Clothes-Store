import { ref } from "vue";

import type {
  ResetPasswordForm,
  ResetPasswordFormErrorMessage,
  SendCodeForm,
  SendCodeFormErrorMessages,
  VerifyCodeForm,
  VerifyCodeFormErrorMessage,
} from "@/entities/login";

export const sendCodeForm = ref<SendCodeForm>({
  name: "",
  emailOrPhone: "",
});

export const sendCodeFormErrorMessages = ref<SendCodeFormErrorMessages>({
  name: "",
  emailOrPhone: "",
});

export const verifyCodeForm = ref<VerifyCodeForm>({
  otpCode: "",
});

export const verifyCodeFormErrorMessage = ref<VerifyCodeFormErrorMessage>({
  otpCode: "",
});

export const resetPasswordForm = ref<ResetPasswordForm>({
  password: "",
});

export const resetPasswordFormErrorMessage = ref<ResetPasswordFormErrorMessage>({
  password: "",
});
