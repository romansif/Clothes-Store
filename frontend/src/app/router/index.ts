import { createRouter, createWebHistory } from "vue-router";
import { useQueryClient } from "@tanstack/vue-query";

import { getCheckoutItems, readMigratedCookie } from "@/shared/lib";
import { useCheckoutSessionStore } from "@/shared/model";
import { routes } from "@/shared/routes";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
    guestOnly?: boolean;
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

const isLoggedIn = () => Boolean(readMigratedCookie("userId"));

router.beforeEach((to, from) => {
  const store = useCheckoutSessionStore();
  const queryClient = useQueryClient();

  if (to.meta.requiresAuth && !isLoggedIn()) {
    return {
      name: "auth.sign-in",
      query: { redirect: to.fullPath },
    };
  }

  if (to.meta.guestOnly && isLoggedIn()) {
    return {
      name: "home",
    };
  }

  const isCheckoutStep = ["checkout.information", "checkout.shipping", "checkout.payment"].includes(String(to.name));

  if (isCheckoutStep) {
    const items = getCheckoutItems(queryClient);
    if (!items.length)
      return {
        name: "cart",
        query: { reset: "1" },
      };
  }

  if (to.name === "cart" && from.path.startsWith("/checkout") && !to.query.reset) {
    return { ...to, query: { ...to.query, reset: "1" } };
  }

  if (to.name === "checkout.shipping" || to.name === "checkout.payment") {
    if (!store.session.contactId || !store.session.addressId) {
      return { name: "checkout.information" };
    }
  }

  if (to.name === "checkout.payment" && !store.session.delivery) {
    return { name: "checkout.shipping" };
  }
});

export default router;
