import { computed } from "vue";

import { COUNTRIES, usePhoneInputStore } from "@/shared/ui/phone-input/phone-input.values";

export const usePhoneInput = () => {
  const store = usePhoneInputStore();

  const currentCountry = computed(() => {
    return COUNTRIES.find((c) => c.code === store.selectedCountryCode);
  });

  const currentMask = computed(() => ({
    mask: currentCountry.value?.mask,
    lazy: false,
  }));

  return {
    currentCountry,
    currentMask,
  };
};
