import { computed, ref } from "vue";
import { defineStore } from "pinia";

import { useLoginFormStore, useResetPasswordFormStore } from "@/entities/auth-form";

export const useLoginAuthStore = defineStore("loginAuth", () => {
  const login = useLoginFormStore();
  const resetPassword = useResetPasswordFormStore();

  const signInSection = ref(false);
  const forgotPassword = ref(false);
  const forgotPasswordStep = ref("sendCode");

  const useLoginErrorMessage = computed(() => {
    const store = useLoginFormStore();

    return store.form.email || store.form.password;
  });

  const toggleSignIn = () => {
    signInSection.value = !signInSection.value;

    login.reset();
  };

  const openForgotPassword = () => {
    forgotPassword.value = true;
  };

  const closeForgotPassword = () => {
    forgotPasswordStep.value = "verifyCode";

    resetPassword.reset();

    forgotPassword.value = false;
  };

  return {
    signInSection,
    forgotPassword,
    forgotPasswordStep,
    useLoginErrorMessage,
    toggleSignIn,
    openForgotPassword,
    closeForgotPassword,
  };
});
