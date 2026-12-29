import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { EDITABLE_CARD } from "@/features/edit-saved-card";
import { usePaymentFormStore } from "@/entities/checkout-payment";
import { handler, queryKeys } from "@/shared/api";
import { usePaymentEditStore } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";

const buildPatch = () => {
  const store = usePaymentFormStore();

  const patch: Record<string, string> = {};
  for (const field of EDITABLE_CARD) {
    const value = String(store.form[field] ?? "").trim();
    if (value) patch[field] = value;
  }
  return patch;
};

export const useUpdateCard = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const paymentModal = usePaymentEditStore();

  const {
    mutate: updateCard,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["updateCard"],
    mutationFn: async () => {
      if (!paymentModal.card_id) {
        throw new Error("Card id is missing");
      }

      const patch = buildPatch();
      if (!Object.keys(patch).length) throw new Error("Nothing to update");

      await handler(`/payment/${paymentModal.card_id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });

      paymentModal.closeEditCard();
    },

    onSuccess: async () => {
      await openNotify({ variant: "edit-payment", state: "success" });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.userPaymentCards }),
        queryClient.invalidateQueries({ queryKey: queryKeys.userPaymentCard }),
      ]);

      paymentModal.closeEditCard();
    },

    onError: async () => {
      await openNotify({ variant: "edit-payment", state: "error" });
    },
  });

  return {
    updateCard,
    isPending,
    isError,
  };
};
