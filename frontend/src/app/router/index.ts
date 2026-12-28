import { createRouter, createWebHistory } from "vue-router";

import { getCheckoutItems } from "@/entities/order";
import { queryClient } from "@/shared/api";
import { readMigratedCookie } from "@/shared/lib";
import { useCheckoutSessionStore } from "@/shared/model";
import { ROUTES, routes } from "@/shared/routes";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
    guestOnly?: boolean;
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, saved) => saved ?? (to.path === from.path ? false : { top: 0 }),
});

// const userId = () => readMigratedCookie("userId") ?? "";
//
// const isLoggedIn = () => Boolean(userId());
//
// const CHECKOUT_STEPS: string[] = [ROUTES.checkoutInformation, ROUTES.checkoutShipping, ROUTES.checkoutPayment];
//
// router.beforeEach((to, from) => {
//   const store = useCheckoutSessionStore();
//
//   if (to.meta.requiresAuth && !isLoggedIn()) {
//     return {
//       name: ROUTES.signIn,
//       query: { redirect: to.fullPath },
//     };
//   }
//
//   if (to.meta.guestOnly && isLoggedIn()) {
//     return { name: ROUTES.home };
//   }
//
//   if (CHECKOUT_STEPS.includes(String(to.name)) && !getCheckoutItems(queryClient).length) {
//     return {
//       name: ROUTES.cart,
//       params: { id: userId() },
//       query: { reset: "1" },
//     };
//   }
//
//   if (to.name === ROUTES.cart && from.path.startsWith("/checkout") && !to.query.reset) {
//     return { ...to, query: { ...to.query, reset: "1" } };
//   }
//
//   if (to.name === ROUTES.checkoutShipping || to.name === ROUTES.checkoutPayment) {
//     if (!store.session.contactId || !store.session.addressId) {
//       return { name: ROUTES.checkoutInformation };
//     }
//   }
//
//   if (to.name === ROUTES.checkoutPayment && !store.session.delivery) {
//     return { name: ROUTES.checkoutShipping };
//   }
// });

export default router;