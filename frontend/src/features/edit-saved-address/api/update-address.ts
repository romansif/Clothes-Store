import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { EDITABLE_ADDRESS } from "@/features/edit-saved-address";
import { useInformationFormStore } from "@/entities/checkout-information";
import { handler, queryKeys } from "@/shared/api";
import { useAddressEditStore } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";

const buildPatch = () => {
  const store = useInformationFormStore();

  const patch: Record<string, string> = {};
  for (const field of EDITABLE_ADDRESS) {
    const value = String(store.form[field] ?? "").trim();
    if (value) patch[field] = value;
  }
  return patch;
};

export const useUpdateAddress = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const addressModal = useAddressEditStore();

  const {
    mutate: updateAddress,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["updateAddress"],
    mutationFn: async () => {
      if (!addressModal.address_id) {
        throw new Error("Address id is missing");
      }

      const patch = buildPatch();
      if (!Object.keys(patch).length) throw new Error("Nothing to update");

      await handler(`/address/${addressModal.address_id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });

      addressModal.closeEditAddress();
    },

    onSuccess: async () => {
      await openNotify({ variant: "edit-address", state: "error" });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.userAddresses }),
        queryClient.invalidateQueries({ queryKey: queryKeys.userAddress }),
      ]);

      addressModal.closeEditAddress();
    },

    onError: async () => {
      await openNotify({ variant: "edit-address", state: "error" });
    },
  });

  return {
    updateAddress,
    isPending,
    isError,
  };
};
