import { ref } from "vue";
import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { addPaymentSchema, usePaymentFormStore } from "@/entities/checkout-payment";
import { orderPriceInfo } from "@/entities/order";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useCheckoutSessionStore } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";
import {ROUTES} from "@/shared/routes";

export const usePlaceOrder = () => {
  const { openNotify } = useBaseModals();
  const store = usePaymentFormStore();
  const checkoutStore = useCheckoutSessionStore();

  const { price, commissionPrice, totalPrice } = orderPriceInfo();

  const router = useRouter();

  const idempotencyKey = ref(crypto.randomUUID());

  const { mutate, isPending, isError } = useMutation({
    mutationKey: ["placeOrder"],
    mutationFn: async ({ useSaved }: { useSaved: boolean }) => {
      const { contactId, addressId, delivery } = checkoutStore.session;
      if (!contactId || !addressId || !delivery) {
        throw new Error("Please complete the contact and shipping steps first");
      }

      let paymentId = checkoutStore.session.paymentId;

      if (useSaved) {
        if (!checkoutStore.session.paymentId) throw new Error("Please choose a saved payment method.");
      } else {
        const result = addPaymentSchema.safeParse(store.form);
        if (!result.success) {
          applyZodErrors(result.error, store.errors);
          return null;
        }

        const isCard = store.form.paymentMethod === "card";
        const payment = await handler<{ id: string }>("/payment", {
          method: "POST",
          body: JSON.stringify(
            isCard
              ? {
                  paymentMethod: "card",
                  cardName: store.form.cardName,
                  cardNumber: store.form.cardNumber,
                  expiryDate: store.form.expiryDate,
                  cardCvv: store.form.cardCvv,
                }
              : { paymentMethod: store.form.paymentMethod },
          ),
        });
        paymentId = payment.id;
        checkoutStore.session.paymentId = payment.id;
      }

      return await handler("/orders", {
        method: "POST",
        body: JSON.stringify({
          addressId,
          contactId,
          paymentId,
          delivery,
          idempotencyKey: idempotencyKey.value,
        }),
      });
    },

    onSuccess: async (order) => {
      if (!order) return;

      checkoutStore.session.receipt = {
        price: price.value,
        commissionPrice: commissionPrice.value,
        totalPrice: totalPrice.value,
      };

      idempotencyKey.value = crypto.randomUUID();
      store.reset();

      await openNotify({ variant: "payment", state: "success" });
      await router.push({ name: ROUTES.checkoutSuccess });
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "payment", state: "error" });
    },
  });

  const placeOrder = (vars: { useSaved: boolean }) => {
    if (!isPending.value) mutate(vars);
  };

  return {
    placeOrder,
    isError,
    isPending,
  };
};
