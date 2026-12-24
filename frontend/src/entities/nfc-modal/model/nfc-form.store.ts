import { ref } from "vue";
import { defineStore } from "pinia";

import type { NfcForm, NfcFormErrorMessages } from "@/entities/nfc-modal/model/nfc-form.types";

const emptyForm = (): NfcForm => ({
  name: "",
  email: "",
  message: "",
});

const emptyErrors = (): NfcFormErrorMessages => ({
  name: "",
  email: "",
  message: "",
});

export const useNfcFormStore = defineStore("nfcForm", () => {
  const form = ref<NfcForm>(emptyForm());
  const errors = ref<NfcFormErrorMessages>(emptyErrors());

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
