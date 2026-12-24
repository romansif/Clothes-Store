import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import type { CartItem } from "@/entities/cart-item";
import { handler } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

const getCartProducts = async (userId: string | null) => {
  return await handler<CartItem[]>(`/cart/${userId}`, {
    method: "GET",
  });
};

export const useCartData = () => {
  const auth = useAuthStore();
  const userId = auth.userId;

  const {
    data: cart,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["cart", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getCartProducts(userId);
    },

    enabled: computed(() => Boolean(userId)),
  });

  return {
    cart: computed(() => cart.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
