import { ref } from "vue";
import { defineStore } from "pinia";

import type { PaymentForm, PaymentFormErrorMessage } from "@/entities/checkout-payment-form";

export const emptyForm = (): PaymentForm => ({
  cardName: "",
  cardNumber: "",
  expiryDate: "",
  cardCvv: "",
  paymentMethod: "",
});

export const emptyErrors = (): PaymentFormErrorMessage => ({
  cardNumber: "",
  expiryDate: "",
  cardCvv: "",
  paymentMethod: "",
});

export const usePaymentFormStore = defineStore("paymentForm", () => {
  const form = ref<PaymentForm>(emptyForm());
  const errors = ref<PaymentFormErrorMessage>(emptyErrors());

  const reset = () => {
    form.value = emptyForm();
    errors.value = emptyForm();
  };

  const resetErrors = () => {
    errors.value = emptyForm();
  };

  return {
    form,
    errors,
    reset,
    resetErrors,
  };
});
