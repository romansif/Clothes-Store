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
          role: loginForm.value.role || "Buyer",
          credential: response.credential,
          created_at: date,
        }),
      });
    },

    onSuccess: async (data) => {
      loginForm.value.role = ''

      localStorage.setItem("userId", data.id);

      await openNotify({ variant: "OAuth", state: "success" });
      await router.push({ name: "profile" });
    },

    onError: async () => {
      await openNotify({ variant: "OAuth", state: "error" });
    },
  });

  return {
    OAuth,
    isPending,
    isError,
  };
};
