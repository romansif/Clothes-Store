import { computed } from "vue";
import { useMutation, useQueryClient } from "@tanstack/vue-query";
import { ZodError } from "zod";

import {
  updateUserEmailSchema,
  updateUserNameSchema,
  updateUserPasswordSchema,
  updateUserPhoneSchema,
  updateUserSurNameSchema,
} from "@/features/profile-data";
import { handler, queryKeys } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useAuthStore, useUpdateUserFormStore } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

const FIELDS = [
  { key: "name", type: "name", schema: updateUserNameSchema },
  { key: "surName", type: "surname", schema: updateUserSurNameSchema },
  { key: "phone", type: "phone", schema: updateUserPhoneSchema },
  { key: "email", type: "email", schema: updateUserEmailSchema },
] as const;

export const useEditUser = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useUpdateUserFormStore();
  const form = useUpdateUserFormStore();
  const auth = useAuthStore();

  const {
    mutate: editUser,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editUser"],
    mutationFn: async () => {
      const userId = computed(() => auth.userId);
      const form = store.form;

      const filled = FIELDS.filter(({ key }) => String(form[key] ?? "").trim());
      if (!filled.length) return null;

      const issues = filled.flatMap(({ schema }) => {
        const result = schema.safeParse(form);
        return result.success ? [] : result.error.issues;
      });
      if (issues.length) {
        applyZodErrors(new ZodError(issues), store.errors);
        return null;
      }

      await Promise.all(
        filled.map(({ key, type }) =>
          handler(`/${type}/${userId.value}`, {
            method: "PATCH",
            body: JSON.stringify({ [key]: form[key] }),
          }),
        ),
      );

      return filled.map(({ key }) => key);
    },

    onSuccess: async (updated) => {
      if (!updated) return;

      form.reset();

      await queryClient.invalidateQueries({ queryKey: queryKeys.user });

      await openNotify({ variant: "profile", state: "success" });
    },

    onError: (err) => {
      applyErrors(err, store.errors);
    },
  });

  return {
    editUser,
    isPending,
    isError,
  };
};

export const useEditUserPassword = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useUpdateUserFormStore();
  const form = useUpdateUserFormStore();
  const auth = useAuthStore();

  const userId = computed(() => auth.userId);

  const {
    mutate: editUserPassword,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editUserPassword"],
    mutationFn: async () => {
      const result = updateUserPasswordSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);
        throw result.error;
      }

      return await handler(`/password/${userId.value}`, {
        method: "POST",
        body: JSON.stringify({
          oldPassword: store.form.oldPassword,
          newPassword: store.form.newPassword,
        }),
      });
    },

    onSuccess: async () => {
      form.resetPassword();

      await queryClient.invalidateQueries({ queryKey: queryKeys.user });

      await openNotify({ variant: "password", state: "success" });
    },

    onError: (err) => {
      applyErrors(err, store.errors);

      throw new Error(`Failed to the change password:`, err);
    },
  });

  return {
    editUserPassword,
    isPending,
    isError,
  };
};
