import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { productHelper } from "@/shared/lib";
import { useAuthStore, type Product } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

type ToggleToFavoritePayload = {
  favorite: {
    id: string;
    userId: string;
    productId: string;
    created_at: string;
    sellerId: string;
  }[];
  product: Product;
};
export const useToggleFavorite = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const auth = useAuthStore();
  const { isFavorite, getProductId } = productHelper();
  const userId = auth.userId;

  const {
    mutate: toggleFavorite,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["toggleFavorite"],
    mutationFn: async ({ favorite, product }: ToggleToFavoritePayload) => {
      const productId = getProductId(product);

      if (!productId) {
        throw new Error("ID товара не найден");
      }

      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      if (!isFavorite(favorite, product, userId)) {
        await handler("/favorites", {
          method: "POST",
          body: JSON.stringify({
            userId: userId,
            productId,
          }),
        });

        await queryClient.invalidateQueries({ queryKey: ["favorite"] });

        await openNotify({ variant: "add-to-favorite", state: "success" });
      } else {
        const favoriteItem = favorite.find((item) => item.productId === productId && item.userId === userId);
        await handler(`/favorites/${favoriteItem?.id}`, {
          method: "DELETE",
        });

        await queryClient.invalidateQueries({ queryKey: ["favorite"] });
      }
    },

    onError: (err) => {
      throw new Error("Ошибка при изменении состояния избранного", { cause: err });
    },
  });

  return {
    toggleFavorite,
    isPending,
    isError,
  };
};
