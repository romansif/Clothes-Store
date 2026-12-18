import { ref } from "vue";
import { defineStore } from "pinia";

export const useAuthPasswordStore = defineStore("authPassword", () => {
  const password = ref(false)

  const togglePassword = () => {
    password.value = !password.value
  }
  return {
    password,
    togglePassword
  }
})
