import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { useAttachments, useSendMessageFormStore } from "@/features/send-message";
import { handler } from "@/shared/api";
import { useConversationId } from "@/shared/lib";

export const useSendMessage = () => {
  const store = useSendMessageFormStore();

  const queryClient = useQueryClient();
  const conversationId = useConversationId();
  const { reset } = useAttachments();

  const {
    mutate: sendMessage,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["sendMessage"],

    mutationFn: async (id: string | null) => {
      const formData = new FormData();

      formData.append("body", store.form.body);
      store.files.forEach((file) => formData.append("images", file));

      return await handler(`/conversations/${id}/messages`, {
        method: "POST",
        body: formData,
      });
    },

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["messages", conversationId.value] }),
        queryClient.invalidateQueries({ queryKey: ["conversations"] }),
      ]);

      store.form.body = "";

      reset();
    },

    onError: () => {},
  });

  return {
    sendMessage,
    isPending,
    isError,
  };
};
