import { computed } from "vue";
import type { QueryClient } from "@tanstack/vue-query";

import { useCartData } from "@/shared/lib";
import { useAuthStore, type CartItem } from "@/shared/model";

export const useCheckoutItems = () => {
  const { cart } = useCartData();

  const checkoutItems = computed<CartItem[]>(() => cart.value.filter((item: CartItem) => item.checked));

  return {
    checkoutItems,
  };
};

export const getCheckoutItems = (queryClient: QueryClient): CartItem[] => {
  const auth = useAuthStore();
  const userId = auth.userId;

  const cart = queryClient.getQueryData<CartItem[]>(["cart", userId]) ?? [];
  return cart.filter((item) => item.checked);
};
