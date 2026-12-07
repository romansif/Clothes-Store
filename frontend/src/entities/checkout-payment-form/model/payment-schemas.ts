import { z } from "zod";

export const addPaymentSchema = z.discriminatedUnion("paymentMethod", [
    z.object({
      paymentMethod: z.literal("card"),

      cardNumber: z.string().trim().min(1, "validation.cardNumberRequired"),

      expiryDate: z.string().trim().min(1, "validation.expiryRequired"),

      cardCvv: z.string().trim().min(3, "validation.cvvRequired")
          .max(4, "validation.cvvRequired"),
    }),

    z.object({
      paymentMethod: z.literal("apple", { message: "validation.paymentMethodInvalid" }),
    }),

    z.object({
      paymentMethod: z.literal("google", { message: "validation.paymentMethodInvalid" }),
    }),

    z.object({
      paymentMethod: z.literal("paypal", { message: "validation.paymentMethodInvalid" }),
    }),
  ],
    { message: "validation.paymentMethodRequired" },
);
