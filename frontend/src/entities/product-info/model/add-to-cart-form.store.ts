import { ref } from "vue";
import { defineStore } from "pinia";

import type { AddForm, AddFormErrorMessage } from "@/entities/product-info";

const emptyForm = (): AddForm => ({
  colors: {
    hex: "",
    colorName: "",
  },
  sizes: "",
});

const emptyErrors = (): AddFormErrorMessage => ({
  colors: "",
  sizes: "",
});

export const useCartFormStore = defineStore("cartForm", () => {
  const form = ref<AddForm>(emptyForm());
  const errors = ref<AddFormErrorMessage>(emptyErrors());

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
