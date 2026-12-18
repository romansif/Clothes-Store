import { usePaymentItemStore } from "@/entities/checkout-payment-item";
import { useCheckoutSessionStore } from "@/shared/model";
import type { UserPayment } from "@/shared/model";

export const useSavedCard = (card: UserPayment) => {
  const store = usePaymentItemStore();
  const checkoutStore = useCheckoutSessionStore();

  checkoutStore.session.paymentId = card.id;
  store.isChosenPayment = true;
};
