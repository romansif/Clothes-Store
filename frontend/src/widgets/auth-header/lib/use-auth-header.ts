import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

export const useAuthHeader = (route: RouteLocationNormalizedLoaded) => {
  const isLogin = computed(() => route.name === "auth.sign-in");
  const isRegister = computed(() => route.name === "auth.sign-up");

  return {
    isLogin,
    isRegister,
  };
};
