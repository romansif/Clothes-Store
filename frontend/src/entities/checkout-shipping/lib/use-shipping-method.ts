import { computed } from "vue";

import { shippingMethods, type ShippingInputProps } from "@/entities/checkout-shipping";

export const useShippingMethod = (props: ShippingInputProps) => {
  const methods = computed(() => {
    return shippingMethods[props.method];
  });

  return {
    methods,
  };
};
