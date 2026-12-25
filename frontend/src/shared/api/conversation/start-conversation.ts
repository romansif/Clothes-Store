import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { ROUTES } from "@/shared/routes";

export const useStartConversation = () => {
  const router = useRouter();

  const {
    mutate: startConversation,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["startConversation"],

    mutationFn: async (id: string) => {
      return await handler("/conversations", {
        method: "POST",
        body: JSON.stringify({
          productId: id,
        }),
      });
    },

    onSuccess: async (data) => {
      await router.push({ name: ROUTES.conversations, params: { id: data.id } });
    },

    onError: async () => {},
  });

  return {
    startConversation,
    isPending,
    isError,
  };
};
