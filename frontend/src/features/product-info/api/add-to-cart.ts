import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { useUnreadCountCartStore } from "@/entities/cart-item";
import { addToCartSchema, useCartFormStore } from "@/entities/product-info";
import { handler, queryKeys } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import type { Product } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

export const useAddToCart = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const cartForm = useCartFormStore();
  const store = useUnreadCountCartStore();

  const {
    mutate: addToCart,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["addToCart"],
    mutationFn: async (product: Product) => {
      const result = addToCartSchema.safeParse(cartForm.form);

      if (!result.success) {
        applyZodErrors(result.error, cartForm.errors);

        throw new Error("Ошибка валидации добавления товара в корзину");
      }

      const currentProduct = product;
      if (!currentProduct) {
        throw new Error("Товар который вы хотите добавить в корзину не найден");
      }

      return await handler(`/cart`, {
        method: "POST",
        body: JSON.stringify({
          productId: currentProduct.id,
          color: {
            hex: cartForm.form.colors.hex,
            colorName: cartForm.form.colors.colorName,
          },
          size: cartForm.form.sizes,
          checked: false,
        }),
      });
    },

    onSuccess: async () => {
      store.increment();
      store.reset();

      await openNotify({ variant: "add-to-cart", state: "success" });

      await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },

    onError: async (err) => {
      applyErrors(err, cartForm.errors);

      await openNotify({ variant: "add-to-cart", state: "error" });
    },
  });

  return {
    addToCart,
    isPending,
    isError,
  };
};
