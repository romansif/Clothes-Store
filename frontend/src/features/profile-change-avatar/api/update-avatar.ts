import { computed } from "vue";
import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

export const useChangeAvatar = () => {
  const queryClient = useQueryClient();
  const auth = useAuthStore();

  const userId = computed(() => auth.userId);

  const {
    mutate: changeAvatar,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["changeAvatar"],
    mutationFn: async (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (!target.files || target.files.length === 0) return;
      const selectedFile = target.files[0];

      const formData = new FormData();
      formData.append("avatar", selectedFile);

      return await handler(`/avatar/${userId.value}`, {
        method: "PATCH",
        body: formData,
      });
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.user });
    },

    onError: (err) => {
      throw new Error("Ошибка при изменении аватара пользователя", { cause: err });
    },
  });

  return {
    changeAvatar,
    isPending,
    isError,
  };
};
