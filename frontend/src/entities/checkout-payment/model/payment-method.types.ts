export type TransactionStatus = "pending" | "requires_action" | "succeeded" | "failed";

export type PaymentMethods = "card" | "apple" | "google" | "paypal";

export interface PaymentMethodDescriptionProps {
  method: PaymentMethods;
  title: string;
  text: string;
  paymentImg: string;
}

export interface PaymentMethodProps {
  apple: PaymentMethodDescriptionProps;
  google: PaymentMethodDescriptionProps;
  paypal: PaymentMethodDescriptionProps;
}

export type Transaction = {
  id: string;
  orderId: string;
  method: string;
  brand: string | null;
  cardLast4: string | null;
  amount: number;
  currency: string;
  status: TransactionStatus;
  failureCode: string | null;
  created_at: string;
  attemptsLeft?: number;
  expires_at?: string;
  resend_at?: string;
  sentTo?: string;
  qr?: string;
};
