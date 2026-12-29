import { computed } from "vue";
import { useRouter } from "vue-router";
import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { useAuthStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const useDeleteAccount = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const auth = useAuthStore();

  const userId = computed(() => auth.userId);
  const router = useRouter();

  const {
    mutate: deleteAccount,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["deleteAccount"],
    mutationFn: async () => {
      return await handler(`/users/${userId.value}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      queryClient.clear();

      await openNotify({ variant: "delete-user", state: "success" });
      await router.push({ name: ROUTES.signIn });
    },

    onError: async () => {
      await openNotify({ variant: "delete-user", state: "error" });
    },
  });

  return {
    deleteAccount,
    isPending,
    isError,
  };
};

export const useLogout = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const auth = useAuthStore();

  const router = useRouter();

  const {
    mutate: logout,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      return await handler("/auth/logout", {
        method: "POST",
      });
    },

    onSuccess: async () => {
      auth.clear();

      queryClient.clear();

      await openNotify({ variant: "logout", state: "success" });
      await router.push({ name: ROUTES.signIn });
    },

    onError: async () => {
      await openNotify({ variant: "logout", state: "error" });
    },
  });

  return {
    logout,
    isPending,
    isError,
  };
};
