import { useMutation } from "@tanstack/vue-query";

import { handler, queryClient } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";

const { openNotify } = useBaseModals();

export const useDeleteAddress = () => {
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

      await queryClient.invalidateQueries({ queryKey: ["userAddresses"] });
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
