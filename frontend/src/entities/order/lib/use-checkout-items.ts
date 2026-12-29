import { computed } from "vue";
import type { QueryClient } from "@tanstack/vue-query";

import { useCartData } from "@/entities/cart-item";
import type { CartItem } from "@/entities/cart-item";
import { queryKeys } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

export const useCheckoutItems = () => {
  const { cart } = useCartData();

  const checkoutItems = computed<CartItem[]>(() => cart.value.filter((item: CartItem) => item.checked));

  return {
    checkoutItems,
  };
};

export const getCheckoutItems = (queryClient: QueryClient): CartItem[] => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const cart = queryClient.getQueryData<CartItem[]>([...queryKeys.cart, userId.value]) ?? [];
  return cart.filter((item) => item.checked);
};
