import { useMutation } from "@tanstack/vue-query";

import type { AddToOrderPayload } from "@/features/cart-item-action";
import { saveOrderItems } from "@/features/cart-item-action";
import { handler } from "@/shared/api";

export const useAddToOrder = () => {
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
