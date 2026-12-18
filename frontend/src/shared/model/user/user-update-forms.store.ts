import { ref } from "vue";
import { defineStore } from "pinia";

import type { UserForm, UserFormErrorMessages } from "@/shared/model";

const emptyForm = (): UserForm => ({
  name: "",
  surName: "",
  phone: "",
  email: "",
  oldPassword: "",
  newPassword: "",
});

const emptyErrors = (): UserFormErrorMessages => ({
  name: "",
  surName: "",
  phone: "",
  email: "",
  oldPassword: "",
  newPassword: "",
});

export const useUpdateUserFormStore = defineStore("updateUserForm", () => {
  const form = ref<UserForm>(emptyForm());
  const errors = ref<UserFormErrorMessages>(emptyErrors());

  const reset = () => {
    form.value = emptyForm();
    errors.value = emptyErrors();
  };

  const resetPassword = () => {
    form.value.oldPassword = emptyForm().oldPassword;
    form.value.newPassword = emptyForm().newPassword;
  };

  const resetErrors = () => {
    errors.value = emptyErrors();
  };

  const resetPasswordErrors = () => {
    errors.value.oldPassword = emptyForm().oldPassword;
    errors.value.newPassword = emptyForm().newPassword;
  };

  return {
    form,
    errors,
    reset,
    resetPassword,
    resetErrors,
    resetPasswordErrors,
  };
});
