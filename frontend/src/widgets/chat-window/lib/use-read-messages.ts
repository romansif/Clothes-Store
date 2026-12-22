import type { ComputedRef } from "vue";
import { useMutation } from "@tanstack/vue-query";

import { handler, queryClient } from "@/shared/api";

export const useReadMessages = (conversationId: ComputedRef<string | null>) => {
  const {
    mutate: readMessage,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["readMessage"],

    mutationFn: async () => {
      return await handler(`/conversations/${conversationId.value}/read`, {
        method: "PATCH",
      });
    },

    onSuccess: async () => {
      await Promise.all([queryClient.invalidateQueries({ queryKey: ["conversations"] })]);
    },

    onError: async () => {},
  });

  return {
    readMessage,
    isPending,
    isError,
  };
};
