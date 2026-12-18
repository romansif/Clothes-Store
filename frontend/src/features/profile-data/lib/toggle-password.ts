import { ref } from "vue";
import { defineStore } from "pinia";

export const useChangePasswordStore = defineStore("changePassword", () => {
  const showOldPassword = ref(false);
  const showNewPassword = ref(false);

  const toggleOldPassword = () => {
    showOldPassword.value = !showOldPassword.value;
  };

  const toggleNewPassword = () => {
    showNewPassword.value = !showNewPassword.value;
  };

  return {
    showOldPassword,
    showNewPassword,

    toggleOldPassword,
    toggleNewPassword,
  };
});
