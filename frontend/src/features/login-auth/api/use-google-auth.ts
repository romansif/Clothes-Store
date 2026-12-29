import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { useLoginFormStore } from "@/entities/auth-form";
import { handler } from "@/shared/api";
import { useAuthStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const signGoogleAuth = () => {
  const { openNotify } = useBaseModals();
  const store = useLoginFormStore();
  const auth = useAuthStore();

  const router = useRouter();

  const {
    mutate: OAuth,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["OAuth"],
    mutationFn: async (response: any) => {
      const date = new Date();

      return await handler("/auth/google", {
        method: "POST",
        body: JSON.stringify({
          credential: response.credential,
          intent: "signIn" as const,
          created_at: date,
          ...(store.form.role ? { role: store.form.role } : {}),
        }),
      });
    },

    onSuccess: async (data) => {
      store.form.role = "";

      auth.setUser(data.id);

      await openNotify({ variant: "OAuth", state: "success" });
      await router.push({ name: ROUTES.profile, params: { id: data.id } });
    },

    onError: async (err) => {
      if (err.name === "ACCOUNT_NOT_FOUND") {
        await openNotify({ variant: "OAuthNotFound", state: "error" });
        return;
      }

      await openNotify({ variant: "OAuth", state: "error" });
    },
  });

  return {
    OAuth,
    isPending,
    isError,
  };
};
