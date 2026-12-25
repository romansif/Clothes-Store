import "@/app/styles/index";

import { createApp, type Directive } from "vue";
import { IMaskDirective } from "vue-imask";
import { VueQueryPlugin } from "@tanstack/vue-query";
import { createPinia } from "pinia";

import App from "@/app/App.vue";
import router from "@/app/router";
import { useOrderStore } from "@/entities/order";
import { queryClient } from "@/shared/api";
import { setUnauthorizedHandler } from "@/shared/api/http";
import { i18n } from "@/shared/i18n";
import { useAuthStore, useCheckoutSessionStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";

setUnauthorizedHandler(async () => {
  useAuthStore().clear();
  useOrderStore().orderItems = [];
  useCheckoutSessionStore().reset();

  const current = router.currentRoute.value;
  if (current.name !== ROUTES.signIn) {
    await router.replace({ name: ROUTES.signIn, query: { redirect: current.fullPath } });
  }
});

const app = createApp(App);

app.directive("mask", IMaskDirective as Directive);

app.use(createPinia()).use(i18n).use(VueQueryPlugin, { queryClient }).use(router).mount("#app");
