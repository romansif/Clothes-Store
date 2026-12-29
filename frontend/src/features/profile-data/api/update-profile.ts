import { useMutation, useQueryClient } from "@tanstack/vue-query";

import type { EditUserPayload } from "@/features/profile-data";
import { handler, queryKeys } from "@/shared/api";
import { applyErrors } from "@/shared/lib";
import { useAuthStore, useUpdateUserFormStore } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

export const useBaseEditUser = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useUpdateUserFormStore();
  const auth = useAuthStore();

  const useId = auth.userId;

  const {
    mutate: baseEditUser,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["baseEditUser"],
    mutationFn: async ({ dataToUpdate, type }: EditUserPayload) => {
      return await handler(`/${type}/${useId}`, {
        method: "PATCH",
        body: JSON.stringify(dataToUpdate),
      });
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.user });

      await openNotify({ variant: "profile", state: "success" });
    },

    onError: (err) => {
      applyErrors(err, store.errors);
    },
  });

  return {
    baseEditUser,
    isPending,
    isError,
  };
};
