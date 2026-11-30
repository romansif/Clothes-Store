import { isChosenPayment } from "@/entities/checkout-payment-item";
import { checkoutSession } from "@/shared/model";
import type { UserPayment } from "@/shared/model";

export const useSavedCard = (card: UserPayment) => {
  checkoutSession.paymentId = card.id;
  isChosenPayment.value = true;
};
