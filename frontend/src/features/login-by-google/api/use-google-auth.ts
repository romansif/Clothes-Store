import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { loginForm } from "@/entities/login-form";
import { handler } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";

const { openNotify } = useBaseModals();

export const signGoogleAuth = () => {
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
          ...(loginForm.value.role ? { role: loginForm.value.role } : {}),
        }),
      });
    },

    onSuccess: async (data) => {
      loginForm.value.role = ''

      localStorage.setItem("userId", data.id);

      await openNotify({ variant: "OAuth", state: "success" });
      await router.push({ name: "profile" });
    },

    onError: async (err) => {
      console.error("OAuth onError:", err);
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
