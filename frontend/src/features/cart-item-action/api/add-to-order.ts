import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { saveOrderItems } from "@/features/cart-item-action";
import type { AddToOrderPayload } from "@/features/cart-item-action";
import { handler, queryKeys } from "@/shared/api";

export const useAddToOrder = () => {
  const queryClient = useQueryClient();

  const {
    mutate: addToOrder,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["addToOrder"],
    mutationFn: async ({ product }: AddToOrderPayload) => {
      return handler(`/cart/${product.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          checked: !product.checked,
        }),
      });
    },

    onSuccess: async (_data, { product, orderItems }) => {
      saveOrderItems(orderItems, product);

      await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },

    onError: (err) => {
      throw new Error(`Ошибка при добавлении товара к заказу`, { cause: err });
    },
  });

  return {
    addToOrder,
    isPending,
    isError,
  };
};
