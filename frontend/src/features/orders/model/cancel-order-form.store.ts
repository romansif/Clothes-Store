import { ref } from "vue";
import { defineStore } from "pinia";

import type { CancelChoiceForm, CancelChoiceFormMessage } from "@/features/orders";

const emptyForm = (): CancelChoiceForm => ({
  cancelChoice: "",
});

const emptyErrors = (): CancelChoiceFormMessage => ({
  cancelChoice: "",
});

export const useCancelOrderFormStore = defineStore("cancelOrderForm", () => {
  const form = ref<CancelChoiceForm>(emptyForm());
  const errors = ref<CancelChoiceFormMessage>(emptyErrors());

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
