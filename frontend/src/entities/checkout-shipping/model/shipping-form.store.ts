import { ref } from "vue";
import { defineStore } from "pinia";

import type { ShippingForm, ShippingFormErrorMessage } from "@/entities/checkout-shipping";

const emptyForm = (): ShippingForm => ({
  delivery: "",
});

const emptyErrors = (): ShippingFormErrorMessage => ({
  delivery: "",
});

export const useShippingFormStore = defineStore("shippingForm", () => {
  const form = ref<ShippingForm>(emptyForm());
  const errors = ref<ShippingFormErrorMessage>(emptyErrors());

  const reset = () => {
    form.value = emptyForm();
    errors.value = emptyErrors();
  };

  const resetErrors = () => {
    errors.value = emptyErrors();
  };

  return {
    form,
    errors,
    reset,
    resetErrors,
  };
});
