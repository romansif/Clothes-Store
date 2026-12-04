import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler } from "@/shared/api";

export const useDeleteFavoriteProduct = () => {
  const queryClient = useQueryClient();

  const {
    mutate: deleteFavoriteItem,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["deleteFavoriteItem"],
    mutationFn: async (id: string | undefined) => {
      return await handler(`/favorites/${id}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["favorite"] });
    },

    onError: (err) => {
      throw new Error(`Ошибка при удалении товара из избранного`, { cause: err });
    },
  });

  return {
    deleteFavoriteItem,
    isPending,
    isError,
  };
};
