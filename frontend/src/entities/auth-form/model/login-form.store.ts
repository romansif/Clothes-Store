import { ref } from "vue";
import { defineStore } from "pinia";

import type { LoginForm, LoginFormErrorMessage } from "@/entities/auth-form";

const emptyForm = (): LoginForm => ({
  email: "",
  phone: "",
  password: "",
  role: "",
});

const emptyErrors = (): LoginFormErrorMessage => ({
  email: "",
  password: "",
  phone: "",
  role: "",
});

export const useLoginFormStore = defineStore("loginForm", () => {
  const form = ref<LoginForm>(emptyForm());
  const errors = ref<LoginForm>(emptyErrors());

  const reset = () => {
    form.value = emptyForm();
    errors.value = emptyErrors();
  };

  const resetErrors = () => {
    errors.value = emptyErrors();
  };

  return {
    form,
    errors,
    reset,
    resetErrors,
  };
});
