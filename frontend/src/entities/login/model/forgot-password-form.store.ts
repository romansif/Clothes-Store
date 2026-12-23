import { ref } from "vue";
import { defineStore } from "pinia";

import type {
  ResetPasswordForm,
  ResetPasswordFormErrorMessage,
  SendCodeForm,
  SendCodeFormErrorMessages,
  VerifyCodeForm,
  VerifyCodeFormErrorMessage,
} from "@/entities/login";

const emptySendCodeForm = (): SendCodeForm => ({
  name: "",
  emailOrPhone: "",
});

const emptySendCodeErrors = (): SendCodeFormErrorMessages => ({
  name: "",
  emailOrPhone: "",
});

const emptyVerifyCodeForm = (): VerifyCodeForm => ({
  otpCode: "",
});

const emptyVerifyCodeErrors = (): VerifyCodeFormErrorMessage => ({
  otpCode: "",
});

const emptyResetPasswordForm = (): ResetPasswordForm => ({
  password: "",
});

const emptyResetPasswordErrors = (): ResetPasswordFormErrorMessage => ({
  password: "",
});

export const useResetPasswordFormStore = defineStore("resetPasswordForm", () => {
  const inputs = ref<HTMLInputElement[]>([]);

  const sendCodeForm = ref<SendCodeForm>(emptySendCodeForm());
  const verifyCodeForm = ref<VerifyCodeForm>(emptyVerifyCodeForm());
  const resetPasswordForm = ref<ResetPasswordForm>(emptyResetPasswordForm());

  const sendCodeErrors = ref<SendCodeFormErrorMessages>(emptySendCodeErrors());
  const verifyCodeErrors = ref<VerifyCodeFormErrorMessage>(emptyVerifyCodeErrors());
  const resetPasswordErrors = ref<ResetPasswordFormErrorMessage>(emptyResetPasswordErrors());

  const resetSendCode = () => {
    sendCodeForm.value = emptySendCodeForm();
    sendCodeErrors.value = emptySendCodeErrors();
  };

  const resetSendCodeErrors = () => {
    sendCodeErrors.value = emptySendCodeErrors();
  };

  const resetVerifyCode = () => {
    verifyCodeForm.value = emptyVerifyCodeForm();
    verifyCodeErrors.value = emptyVerifyCodeErrors();
  };

  const resetVerifyCodeErrors = () => {
    verifyCodeErrors.value = emptyVerifyCodeErrors();
  };

  const resetResetPassword = () => {
    resetPasswordForm.value = emptyResetPasswordForm();
    resetPasswordErrors.value = emptyResetPasswordErrors();
  };

  const resetResetPasswordErrors = () => {
    resetPasswordErrors.value = emptyResetPasswordErrors();
  };

  const reset = () => {
    sendCodeForm.value = emptySendCodeForm();
    sendCodeErrors.value = emptySendCodeErrors();
    verifyCodeForm.value = emptyVerifyCodeForm();
    verifyCodeErrors.value = emptyVerifyCodeErrors();
    resetPasswordForm.value = emptyResetPasswordForm();
    resetPasswordErrors.value = emptyResetPasswordErrors();
  };

  return {
    inputs,
    sendCodeForm,
    verifyCodeForm,
    resetPasswordForm,
    sendCodeErrors,
    verifyCodeErrors,
    resetPasswordErrors,
    resetSendCode,
    resetSendCodeErrors,
    resetVerifyCode,
    resetVerifyCodeErrors,
    resetResetPassword,
    resetResetPasswordErrors,
    reset,
  };
});
