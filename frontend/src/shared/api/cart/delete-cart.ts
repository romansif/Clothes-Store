import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";

export const useDeleteCartItem = () => {
  const queryClient = useQueryClient();
  const {
    mutate: deleteCartItem,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["deleteCartItem"],
    mutationFn: async (id: string) => {
      return await handler(`/cart/${id}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });

  return {
    deleteCartItem,
    isPending,
    isError,
  };
};
