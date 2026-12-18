import { computed, ref } from "vue";
import { useLocalStorage } from "@vueuse/core";
import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
  const userId = useLocalStorage<string | null>("userId", null);
  const isLoggedIn = computed(() => !!userId.value);
  const password = ref(false);

  const setUser = (id: string) => {
    userId.value = id;
  };
  const clear = () => {
    userId.value = null;
  };

  const togglePassword = () => {
    password.value = !password.value;
  };
  return {
    userId,
    isLoggedIn,
    password,
    setUser,
    clear,
    togglePassword,
  };
});
