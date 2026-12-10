import { clearForgotPasswordForm, clearLoginForm, forgotPassword, showSignSection } from "@/features/login-auth";

export const toggleSignIn = () => {
  showSignSection.value.signIn = !showSignSection.value.signIn;

  clearLoginForm();
};

export const openForgotPassword = () => {
  forgotPassword.value = true;
};

export const closeForgotPassword = () => {
  clearForgotPasswordForm();

  forgotPassword.value = false;
};
