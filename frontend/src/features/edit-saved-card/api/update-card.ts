import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { EDITABLE_CARD } from "@/features/edit-saved-card";
import { paymentForm } from "@/entities/checkout-payment-form";
import { handler } from "@/shared/api";
import { card_id, closeEditCard } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";

const { openNotify } = useBaseModals();

const buildPatch = () => {
  const patch: Record<string, string> = {};
  for (const field of EDITABLE_CARD) {
    const value = String(paymentForm.value[field] ?? "").trim();
    if (value) patch[field] = value;
  }
  return patch;
};

export const useUpdateCard = () => {
  const queryClient = useQueryClient();

  const {
    mutate: updateCard,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["updateCard"],
    mutationFn: async () => {
      if (!card_id) {
        throw new Error("Card id is missing");
      }

      const patch = buildPatch();
      if (!Object.keys(patch).length) throw new Error("Nothing to update");

      await handler(`/payment/${card_id.value}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });

      closeEditCard();
    },

    onSuccess: async () => {
      await openNotify({ variant: "edit-payment", state: "success" });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["userPaymentCards"] }),
        queryClient.invalidateQueries({ queryKey: ["userPaymentCard"] }),
      ]);

      closeEditCard();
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
