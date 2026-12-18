import { type PaymentMethods, usePaymentFormStore } from "@/entities/checkout-payment-form";

export interface PaymentForm {
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cardCvv: string;
  paymentMethod: PaymentMethods | "";
}

export interface PaymentFormErrorMessage {
  cardNumber: string;
  expiryDate: string;
  cardCvv: string;
  paymentMethod: string;
}

export type Payment = ReturnType<typeof usePaymentFormStore>["form"];