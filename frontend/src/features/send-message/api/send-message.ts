import { ref } from "vue";
import { handler } from "@/shared/api";
import { useConversationId } from "@/shared/lib";
import { useMutation, useQueryClient } from "@tanstack/vue-query";
import { sendMessageForm, useAttachments } from "@/features/send-message";

export const previews = ref<string[]>([]);
export const files = ref<File[]>([]);
export const fileInput = ref<HTMLInputElement | null>(null);

export const useSendMessage = () => {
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

      formData.append("body", sendMessageForm.value.body);
      files.value.forEach((file) => formData.append("images", file));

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

      sendMessageForm.value.body = "";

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


