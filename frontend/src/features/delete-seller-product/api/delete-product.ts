import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  const { openNotify } = useBaseModals();

  const {
    mutate: deleteProduct,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["deleteProduct"],
    mutationFn: async (id: string) => {
      return await handler(`/products/${id}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "delete-product", state: "success" });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.filteredProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.myProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.yearProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.weekProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.seasonCatalog }),
      ]);
    },

    onError: async () => {
      await openNotify({ variant: "delete-product", state: "error" });
    },
  });

  return {
    deleteProduct,
    isPending,
    isError,
  };
};
