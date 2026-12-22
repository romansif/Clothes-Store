import { computed } from "vue";
import type { RouteLocationNormalizedLoaded, Router } from "vue-router";

import { useUnCheckCartItem } from "@/widgets/checkout-header";

export const useCheckoutHeader = (route: RouteLocationNormalizedLoaded, router: Router) => {
  const { unCheckCartItem } = useUnCheckCartItem();

  const goBack = () => {
    if (route.name === "checkout.information") {
      unCheckCartItem();
    }

    router.back();
  };

  const isInfo = computed(() => route.name === "checkout.information");
  const isShipping = computed(() => route.name === "checkout.shipping");
  const isPayment = computed(() => route.name === "checkout.payment");

  return {
    goBack,
    isInfo,
    isShipping,
    isPayment,
  };
};
