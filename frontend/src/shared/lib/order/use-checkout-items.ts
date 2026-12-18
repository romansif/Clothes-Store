import { computed } from "vue";
import { queryClient } from "@/shared/api";
import { useCartData } from "@/shared/lib";
import { type CartItem, useAuthStore } from "@/shared/model";

export const useCheckoutItems = () => {
  const { cart } = useCartData();

  const checkoutItems = computed<CartItem[]>(() => cart.value.filter((item: CartItem) => item.checked));

  return {
    checkoutItems,
  };
};

export const getCheckoutItems = (): CartItem[] => {
  const auth = useAuthStore()
  const userId = auth.userId

  const cart = queryClient.getQueryData<CartItem[]>(["cart", userId]) ?? [];
  return cart.filter((item) => item.checked);
};
