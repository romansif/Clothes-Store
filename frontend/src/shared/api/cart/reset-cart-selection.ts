import { useMutation } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { useOrderStore } from "@/shared/model";

export const useResetCartSelection = () => {
  const store = useOrderStore();

  const { mutate: resetSelection, isPending } = useMutation({
    mutationKey: ["resetSelection"],
    mutationFn: async () => {
      return await handler("/reset-selection", {
        method: "POST",
      });
    },

    onSuccess: async () => {
      store.orderItems = [];
      localStorage.removeItem("orderItems");
    },
  });

  return {
    resetSelection,
    isPending,
  };
};
