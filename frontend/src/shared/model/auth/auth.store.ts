import { computed, ref } from "vue";
import { defineStore } from "pinia";

import { readMigratedCookie, writeCookie } from "@/shared/lib";

export const useAuthStore = defineStore("auth", () => {
  const userId = ref<string | null>(readMigratedCookie("userId"));

  const isLoggedIn = computed(() => !!userId.value);
  const password = ref(false);

  const setUser = (id: string) => {
    userId.value = id;
    writeCookie("userId", id);
  };

  const clear = () => {
    userId.value = null;
    writeCookie("userId", null);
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
