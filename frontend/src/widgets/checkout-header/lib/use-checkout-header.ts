import { computed } from "vue";
import type { RouteLocationNormalizedLoaded, Router } from "vue-router";

import { useUnCheckCartItem } from "@/widgets/checkout-header";
import { ROUTES } from "@/shared/routes";

export const useCheckoutHeader = (route: RouteLocationNormalizedLoaded, router: Router) => {
  const { unCheckCartItem } = useUnCheckCartItem();

  const goBack = () => {
    if (route.name === ROUTES.checkoutInformation) {
      unCheckCartItem();
    }

    router.back();
  };

  const isInfo = computed(() => route.name === ROUTES.checkoutInformation);
  const isShipping = computed(() => route.name === ROUTES.checkoutShipping);
  const isPayment = computed(() => route.name === ROUTES.checkoutPayment);
  const isPaymentSuccess = computed(() => route.name === ROUTES.checkoutSuccess);

  return {
    goBack,
    isInfo,
    isShipping,
    isPayment,
    isPaymentSuccess,
  };
};
