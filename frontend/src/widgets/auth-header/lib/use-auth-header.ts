import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

import { ROUTES } from "@/shared/routes";

export const useAuthHeader = (route: RouteLocationNormalizedLoaded) => {
  const isLogin = computed(() => route.name === ROUTES.signIn);
  const isRegister = computed(() => route.name === ROUTES.signUp);

  return {
    isLogin,
    isRegister,
  };
};
