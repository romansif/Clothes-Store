import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";

export const useAuthStore = defineStore("auth", () => {
  const userId = useLocalStorage<string | null>("userId", null);
  const isLoggedIn = computed(() => !!userId.value);
  const password = ref(false)

  const setUser = (id: string) => {
    userId.value = id;
  };
  const clear = () => {
    userId.value = null;
  };

  const togglePassword = () => {
    password.value = !password.value
  }
  return {
    userId,
    isLoggedIn,
    password,
    setUser,
    clear,
    togglePassword
  }
})
