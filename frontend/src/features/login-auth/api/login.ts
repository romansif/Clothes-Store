import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { loginSchema, useLoginFormStore } from "@/entities/auth-form";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useAuthStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const signIn = () => {
  const { openNotify } = useBaseModals();
  const store = useLoginFormStore();
  const auth = useAuthStore();
  const router = useRouter();

  const {
    mutate: login,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["login"],
    mutationFn: async () => {
      store.resetErrors();

      const result = loginSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);

        throw new Error("Ошибка валидации авторизации");
      }

      return await handler("/auth/signIn", {
        method: "POST",
        body: JSON.stringify({
          email: store.form.email,
          password: store.form.password,
          role: store.form.role,
        }),
      });
    },

    onSuccess: async (data) => {
      store.reset();

      auth.setUser(data.id);

      await openNotify({ variant: "login", state: "success" });
      await router.push({ name: ROUTES.profile, params: { id: data.id } });
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "login", state: "error" });
    },
  });

  return {
    login,
    isPending,
    isError,
  };
};
