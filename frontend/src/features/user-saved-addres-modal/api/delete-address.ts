import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";

export const useDeleteAddress = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();

  const {
    mutate: deleteAddressItem,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["deleteAddressItem"],
    mutationFn: async (id: string) => {
      await handler(`/address/${id}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "delete-address", state: "success" });

      await queryClient.invalidateQueries({ queryKey: queryKeys.userAddresses });
    },

    onError: async () => {
      await openNotify({ variant: "delete-address", state: "error" });
    },
  });

  return {
    deleteAddressItem,
    isPending,
    isError,
  };
};
