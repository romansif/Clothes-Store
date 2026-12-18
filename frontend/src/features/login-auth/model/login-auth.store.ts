import { ref } from "vue";
import { defineStore } from "pinia";

import { useLoginFormStore, useResetPasswordFormStore } from "@/entities/login";

export const useLoginAuthStore = defineStore("loginAuth", () => {
  const login = useLoginFormStore();
  const resetPassword = useResetPasswordFormStore();

  const signInSection = ref(false);
  const forgotPassword = ref(false);
  const forgotPasswordStep = ref("sendCode");

  const toggleSignIn = () => {
    signInSection.value = !signInSection.value;

    login.reset();
  };

  const openForgotPassword = () => {
    forgotPassword.value = true;
  };

  const closeForgotPassword = () => {
    resetPassword.reset();

    forgotPassword.value = false;
  };

  return {
    signInSection,
    forgotPassword,
    forgotPasswordStep,
    toggleSignIn,
    openForgotPassword,
    closeForgotPassword,
  };
});
