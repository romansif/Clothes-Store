import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys, useDeleteCartItem } from "@/shared/api";
import { useProductsData } from "@/shared/lib";
import type { ColorItem } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

type UpdateCartItemPayload = {
  type: "add" | "remove";
  cartItem: {
    id: string;
    userId: string;
    productId: string;
    quantity: number;
    checked: boolean;
    created_at: string;
    color: ColorItem;
    size: string;
    sellerId: string;
  };
};

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  const { openNotify } = useBaseModals();
  const { deleteCartItem } = useDeleteCartItem();
  const { products } = useProductsData();

  const {
    mutate: updateCartItemQuantity,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["updateCartItemQuantity"],
    mutationFn: async ({ type, cartItem }: UpdateCartItemPayload) => {
      if (!cartItem.id || !cartItem.productId) {
        throw new Error(`В корзине нет id или productId ${cartItem.productId}`);
      }

      const product = products.value.find((p) => p.id === cartItem.productId);
      if (!product) throw new Error("Товар не найден");

      if (!cartItem) throw new Error("Вариант товара в корзине не найден");

      const stockItem = product.variants.find((v) => v.hex === cartItem.color.hex && String(v.size) === String(cartItem.size));
      if (!stockItem) throw new Error("Вариант товара не найден");

      const currentQuantity = Number(cartItem.quantity);
      const stock = Number(stockItem.count);

      if (type === "remove" && currentQuantity <= 1) {
        return deleteCartItem(cartItem.id);
      }

      if (type === "add" && currentQuantity >= stock) {
        await openNotify({ variant: "add-to-cart", state: "error" });
        return;
      }

      const newQuantity = type === "add" ? currentQuantity + 1 : currentQuantity - 1;

      return await handler(`/cart/${cartItem.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          quantity: newQuantity,
        }),
      });
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },

    onError: (err) => {
      throw new Error("Ошибка при изменении количества товара в корзине:", err);
    },
  });

  return { updateCartItemQuantity, isPending, isError };
};
