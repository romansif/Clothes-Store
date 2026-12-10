import {
  loginForm,
  loginFormErrorMessages,
  resetPasswordForm,
  resetPasswordFormErrorMessage,
  sendCodeForm,
  sendCodeFormErrorMessages,
  verifyCodeForm,
  verifyCodeFormErrorMessage,
} from "@/entities/login";

export const clearLoginForm = () => {
  loginForm.value.email = "";
  loginForm.value.password = "";
  loginForm.value.phone = "";
  loginForm.value.role = "";

  loginFormErrorMessages.value.email = "";
  loginFormErrorMessages.value.password = "";
  loginFormErrorMessages.value.phone = "";
  loginFormErrorMessages.value.role = "";
};

export const clearLoginFormMessages = () => {
  loginFormErrorMessages.value.email = "";
  loginFormErrorMessages.value.password = "";
  loginFormErrorMessages.value.phone = "";
  loginFormErrorMessages.value.role = "";
};

export const clearForgotPasswordForm = () => {
  sendCodeForm.value.name = "";
  sendCodeForm.value.emailOrPhone = "";
  verifyCodeForm.value.otpCode = "";
  resetPasswordForm.value.password = "";

  sendCodeFormErrorMessages.value.name = "";
  sendCodeFormErrorMessages.value.emailOrPhone = "";
  verifyCodeFormErrorMessage.value.otpCode = "";
  resetPasswordFormErrorMessage.value.password = "";
};

export const clearForgotPasswordFormMessages = () => {
  sendCodeFormErrorMessages.value.name = "";
  sendCodeFormErrorMessages.value.emailOrPhone = "";
  verifyCodeFormErrorMessage.value.otpCode = "";
  resetPasswordFormErrorMessage.value.password = "";
};
