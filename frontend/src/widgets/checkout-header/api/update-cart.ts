import { computed } from "vue";
import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { useOrderStore } from "@/entities/order";
import { handler, queryKeys } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

export const useUnCheckCartItem = () => {
  const queryClient = useQueryClient();
  const store = useOrderStore();
  const auth = useAuthStore();

  const userId = computed(() => auth.userId);

  const { mutate: unCheckCartItem, isPending } = useMutation({
    mutationKey: ["unCheckCartItem"],
    mutationFn: async () => {
      const allCartItems = await handler(`/cart/${userId.value}`, {
        method: "GET",
      });
      for (const item of allCartItems) {
        await handler(`/cart/${item.id}`, {
          method: "PATCH",
          body: JSON.stringify({
            checked: false,
          }),
        });
      }
    },

    onSuccess: async () => {
      store.orderItems = [];

      await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },

    onError: (err) => {
      throw new Error(`Ошибка при изменения статуса товаров корзины`, { cause: err });
    },
  });

  return {
    unCheckCartItem,
    isPending,
  };
};
