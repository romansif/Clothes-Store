import { useMutation } from "@tanstack/vue-query";

import { handler } from "@/shared/api";

export const useResetCartSelection = () => {
  const { mutate: resetSelection, isPending } = useMutation({
    mutationKey: ["resetSelection"],
    mutationFn: async () => {
      return await handler("/reset-selection", {
        method: "POST",
      });
    },
  });

  return {
    resetSelection,
    isPending,
  };
};
