import { computed } from "vue";
import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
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
  const userId = computed(() => auth.userId);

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

      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      if (!isFavorite(favorite, product, userId.value)) {
        await handler("/favorites", {
          method: "POST",
          body: JSON.stringify({
            userId: userId.value,
            productId,
          }),
        });

        await queryClient.invalidateQueries({ queryKey: queryKeys.favorite });

        await openNotify({ variant: "add-to-favorite", state: "success" });
      } else {
        const favoriteItem = favorite.find((item) => item.productId === productId && item.userId === userId.value);
        await handler(`/favorites/${favoriteItem?.id}`, {
          method: "DELETE",
        });

        await queryClient.invalidateQueries({ queryKey: queryKeys.favorite });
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
