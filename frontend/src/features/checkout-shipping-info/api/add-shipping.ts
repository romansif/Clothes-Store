import { useRouter } from "vue-router";

import { addShippingSchema, useShippingFormStore } from "@/entities/checkout-shipping";
import { applyZodErrors } from "@/shared/lib";
import { useCheckoutSessionStore, type DeliveryMethod } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const useSelectShipping = () => {
  const { openNotify } = useBaseModals();
  const store = useShippingFormStore();
  const checkoutStore = useCheckoutSessionStore();

  const router = useRouter();

  const selectShipping = async () => {
    const result = addShippingSchema.safeParse(store.form);
    if (!result.success) {
      applyZodErrors(result.error, store.errors);
      return null;
    }

    checkoutStore.session.delivery = store.form.delivery as DeliveryMethod;

    await openNotify({ variant: "shipping", state: "success" });

    await router.push({ name: ROUTES.checkoutPayment });
  };

  return {
    selectShipping,
  };
};
