import { createRouter, createWebHistory } from "vue-router";

import { getCheckoutItems } from "@/shared/lib";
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

const isLoggedIn = () => Boolean(localStorage.getItem("userId"));

router.beforeEach((to, from) => {
  const store = useCheckoutSessionStore();

  if (to.meta.requiresAuth && !isLoggedIn()) {
    return {
      name: "signIn",
      query: { redirect: to.fullPath },
    };
  }

  if (to.meta.guestOnly && isLoggedIn()) {
    return {
      name: "home",
    };
  }

  const isCheckoutStep = ["information", "shipping", "payment"].includes(String(to.name));

  if (isCheckoutStep) {
    const items = getCheckoutItems();
    if (!items.length)
      return {
        name: "cart",
        query: { reset: "1" },
      };
  }

  if (to.name === "cart" && from.path.startsWith("/checkout") && !to.query.reset) {
    return { ...to, query: { ...to.query, reset: "1" } };
  }

  if (to.name === "shipping" || to.name === "payment") {
    if (!store.session.contactId || !store.session.addressId) {
      return { name: "information" };
    }
  }

  if (to.name === "payment" && !store.session.delivery) {
    return { name: "shipping" };
  }
});

export default router;
