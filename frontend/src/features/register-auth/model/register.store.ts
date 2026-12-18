import { ref } from "vue";
import { defineStore } from "pinia";

import type { RegisterFormErrorMessage, RegisterFormModel, Role } from "@/features/register-auth";

const emptyForm = (): RegisterFormModel => ({
  name: "",
  surName: "",
  phone: "",
  email: "",
  password: "",
});

const emptyErrors = (): RegisterFormErrorMessage => ({
  name: "",
  surName: "",
  phone: "",
  email: "",
  password: "",
});

export const useRegisterFormStore = defineStore("registerForm", () => {
  const currentRole = ref<Role>("Buyer");

  const form = ref<RegisterFormModel>(emptyForm());
  const errors = ref<RegisterFormErrorMessage>(emptyErrors());

  const reset = () => {
    form.value = emptyForm();
    errors.value = emptyErrors();
  };

  const resetErrors = () => {
    errors.value = emptyErrors();
  };

  return {
    currentRole,
    form,
    errors,
    reset,
    resetErrors,
  };
});
