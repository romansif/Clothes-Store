import { ref } from "vue";
import { defineStore } from "pinia";

import type { InformationForm, InformationFormErrorMessage } from "@/entities/checkout-information";

const emptyForm = (): InformationForm => ({
  addressName: "",
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  country: "",
  stateRegion: "",
  address: "",
  city: "",
  postalCode: "",
});

const emptyErrors = (): InformationFormErrorMessage => ({
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  country: "",
  stateRegion: "",
  address: "",
  city: "",
  postalCode: "",
});

export const useInformationFormStore = defineStore("informationForm", () => {
  const form = ref<InformationForm>(emptyForm());
  const errors = ref<InformationFormErrorMessage>(emptyErrors());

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
