import { useMutation } from "@tanstack/vue-query";

import { handler, queryClient } from "@/shared/api";

export const useDeleteCartItem = () => {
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
      await queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  return {
    deleteCartItem,
    isPending,
    isError,
  };
};
