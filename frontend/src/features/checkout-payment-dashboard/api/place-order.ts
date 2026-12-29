import { ref } from "vue";
import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";
import { addPaymentSchema, type Transaction, usePaymentFormStore } from "@/entities/checkout-payment";
import { orderPriceInfo } from "@/entities/order";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useCheckoutSessionStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";
import { useOtpPaymentStore } from "@/features/checkout-payment-dashboard";


export const usePlaceOrder = () => {
  const { openNotify } = useBaseModals();
  const otpStore = useOtpPaymentStore();
  const store = usePaymentFormStore();
  const checkoutStore = useCheckoutSessionStore();
  const { price, commissionPrice, totalPrice } = orderPriceInfo();
  const router = useRouter();

  const orderKey = ref(crypto.randomUUID());
  const otp = ref<Transaction | null>(null);

  const success = async (txn: Transaction) => {
    if (txn.status === "requires_action") {
      otpStore.errors = otp.value ? "checkout.otp.wrongCode" : "";
      otp.value = txn;
      return;
    }

    otpStore.reset();
    otp.value = null;
    if (txn.status === "failed") {
      await openNotify({ variant: "payment", state: "error" });
      return;
    }

    checkoutStore.session.receipt = {
      price: price.value,
      commissionPrice: commissionPrice.value,
      totalPrice: totalPrice.value,
    };
    orderKey.value = crypto.randomUUID();
    store.reset();

    await openNotify({ variant: "payment", state: "success" });
    await router.push({ name: ROUTES.checkoutSuccess });
  }

  const error = async (err: unknown) => {
    applyErrors(err, store.errors);
    await openNotify({ variant: "payment", state: "error" });
  }

  const {
    mutate,
    isPending,
    isError
  } = useMutation({
    mutationKey: ["placeOrder"],
    mutationFn: async ({ useSaved }: { useSaved: boolean }) => {
      console.log("1 mutationFn start", useSaved);
      const { contactId, addressId, delivery } = checkoutStore.session;
      if (!contactId || !addressId || !delivery) {
        throw new Error("Please complete the contact and shipping steps first");
      }

      let paymentId = checkoutStore.session.paymentId;
      let paymentMethod: string = store.form.paymentMethod;
      let cardData = {};

      if(useSaved){
        if (!paymentId) throw new Error("Please choose a saved payment method.");

        const saved = await handler<{ paymentMethod: string }>(`/payment/item/${paymentId}`, {
          method: "GET"
        });

        paymentMethod = saved.paymentMethod;
        if (paymentMethod === "card") cardData = { savedPaymentId: paymentId, cvv: store.form.cardCvv };

      }else{
        const result = addPaymentSchema.safeParse(store.form);
        if (!result.success) {
          applyZodErrors(result.error, store.errors);
          return null;
        }

        const isCard = paymentMethod === "card";
        const payment = await handler<{ id: string }>("/payment", {
          method: "POST",
          body: JSON.stringify(
              isCard
                  ? {
                    paymentMethod,
                    cardName: store.form.cardName,
                    cardNumber: store.form.cardNumber,
                    expiryDate: store.form.expiryDate,
                    cardCvv: store.form.cardCvv,
                  }
                  : { paymentMethod },
          ),
        });
        paymentId = payment.id;
        checkoutStore.session.paymentId = payment.id;

        if (isCard) {
          cardData = {
            card: { number: store.form.cardNumber, expiry: store.form.expiryDate, cvv: store.form.cardCvv },
          };
        }
      }

      const order = await handler<{ data: { id: string } }>("/orders", {
        method: "POST",
        body: JSON.stringify({ addressId, contactId, paymentId, delivery, idempotencyKey: orderKey.value }),
      });

      return await handler<Transaction>("/checkout/pay", {
        method: "POST",
        body: JSON.stringify({
          orderId: order.data.id,
          paymentMethod,
          idempotencyKey: crypto.randomUUID(),
          ...cardData,
        }),
      });
    },

    onSuccess: async (txn) => {
      console.log("pay response:", txn);
      if (txn) await success(txn)
    },

    onError: async (err, txn) => {
      console.log("pay response:", txn);
      await error(err)
    },
  });

  const {
    mutate: confirm,
    isPending: isConfirming
  } = useMutation({
    mutationFn: async (code: string) => {
        return await handler<Transaction>(`/checkout/transactions/${otp.value!.id}/confirm`, {
          method: "POST",
          body: JSON.stringify({ code }),
        })
    },

    onSuccess: (txn) => success(txn),

    onError: async (err) => await error(err),

  });

  const {
    mutate: resend,
    isPending: isResending
  } = useMutation({
    mutationFn: async () =>
        await handler<Transaction>(`/checkout/transactions/${otp.value!.id}/resend`, { method: "POST" }),

    onSuccess: (txn) => {
      otp.value = txn;
      otpStore.reset();
    },

    onError: (err) => error(err),
  });

  const resendOtp = () => {
    if (otp.value && !isResending.value) resend();
  };

  const placeOrder = (vars: { useSaved: boolean }) => {
    console.log("0 placeOrder called", vars, "isPending:", isPending.value);
    if (!isPending.value) mutate(vars);
  };

  const confirmOtp = (code: string) => {
    if (otp.value && !isConfirming.value) confirm(code);
  };

  return {
    resendOtp,
    placeOrder,
    confirmOtp,
    otp,
    isError,
    isResending,
    isPending,
    isConfirming
  };
};