import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { useAuthStore } from "@/shared/model";
import { useOrderStore } from "@/entities/order";

export const useUnCheckCartItem = () => {
  const queryClient = useQueryClient();
  const store = useOrderStore();
  const auth = useAuthStore();

  const userId = auth.userId;

  const { mutate: unCheckCartItem, isPending } = useMutation({
    mutationKey: ["unCheckCartItem"],
    mutationFn: async () => {
      const allCartItems = await handler(`/cart/${userId}`, {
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

      await queryClient.invalidateQueries({ queryKey: ["cart"] });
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
