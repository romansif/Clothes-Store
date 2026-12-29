import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";

export const useDeletePayment = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();

  const {
    mutate: deletePaymentCard,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["deletePaymentCard"],
    mutationFn: async (id: string) => {
      return await handler(`/payment/${id}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "delete-payment", state: "success" });

      await queryClient.invalidateQueries({ queryKey: queryKeys.userPaymentCards });
    },

    onError: async () => {
      await openNotify({ variant: "delete-payment", state: "error" });
    },
  });

  return {
    deletePaymentCard,
    isPending,
    isError,
  };
};
