import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { registerSchema, useRegisterFormStore } from "@/features/register-auth";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useAuthStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const signUp = () => {
  const { openNotify } = useBaseModals();
  const store = useRegisterFormStore();
  const auth = useAuthStore();

  const router = useRouter();

  const {
    mutate: register,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["register"],
    mutationFn: async (role: string) => {
      store.resetErrors();

      const result = registerSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);
        throw new Error("Ошибка валидации регистрации");
      }

      const date = new Date();

      return await handler("/auth/signUp", {
        method: "POST",
        body: JSON.stringify({
          role: role,
          name: store.form.name,
          surName: store.form.surName,
          phone: store.form.phone,
          email: store.form.email,
          password: store.form.password,
          created_at: date,
        }),
      });
    },

    onSuccess: async (data) => {
      store.reset();

      auth.setUser(data.id);

      await openNotify({ variant: "register", state: "success" });
      await router.push({ name: ROUTES.profile, params: { id: data.id } });
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "register", state: "error" });
    },
  });

  return {
    register,
    isPending,
    isError,
  };
};
