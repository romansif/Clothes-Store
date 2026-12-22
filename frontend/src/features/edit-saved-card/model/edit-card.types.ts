import type { Payment } from "@/entities/checkout-payment";

export const EDITABLE_CARD: (keyof Payment)[] = ["cardName", "cardNumber", "expiryDate"] satisfies (keyof Payment)[];
