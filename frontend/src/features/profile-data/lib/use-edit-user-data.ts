import { handler } from "@/shared/api";
import { useMutation, useQueryClient } from "@tanstack/vue-query";
import {
  updateUserEmailSchema,
  updateUserNameSchema,
  updateUserPasswordSchema,
  updateUserPhoneSchema,
  updateUserSurNameSchema,
} from "@/features/profile-data";
import { applyErrors, applyZodErrors, clearUsersForms } from "@/shared/lib";
import { updateUserForm, updateUserFormErrorMessages } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

const {
  clearUpdateUserFormPhone,
  clearUpdateUserFormEmail,
  clearUpdateUserFormName,
  clearUpdateUserFormSurName,
  clearUpdateUserFormPassword,
} = clearUsersForms();

import { ZodError } from "zod";

const FIELDS = [
  { key: "name", type: "name", schema: updateUserNameSchema },
  { key: "surName", type: "surname", schema: updateUserSurNameSchema },
  { key: "phone", type: "phone", schema: updateUserPhoneSchema },
  { key: "email", type: "email", schema: updateUserEmailSchema },
] as const;

export const useEditUser = () => {
  const queryClient = useQueryClient();
  const { openNotify } = useBaseModals();

  const {
    mutate: editUser,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editUser"],
    mutationFn: async () => {
      const userId = localStorage.getItem("userId");
      const form = updateUserForm.value;

      const filled = FIELDS.filter(({ key }) => String(form[key] ?? "").trim());
      if (!filled.length) return null;

      const issues = filled.flatMap(({ schema }) => {
        const result = schema.safeParse(form);
        return result.success ? [] : result.error.issues;
      });
      if (issues.length) {
        applyZodErrors(new ZodError(issues), updateUserFormErrorMessages);
        return null;
      }

      await Promise.all(
          filled.map(({ key, type }) =>
              handler(`/${type}/${userId}`, {
                method: "PATCH",
                body: JSON.stringify({ [key]: form[key] }),
              }),
          ),
      );

      return filled.map(({ key }) => key);
    },

    onSuccess: async (updated) => {
      if (!updated) return;

      clearUpdateUserFormName();
      clearUpdateUserFormSurName();
      clearUpdateUserFormPhone();
      clearUpdateUserFormEmail();

      await queryClient.invalidateQueries({ queryKey: ["user"] });

      await openNotify({ variant: "profile", state: "success" });
    },

    onError: (err) => {
      applyErrors(err, updateUserFormErrorMessages);
    },
  });

  return {
    editUser,
    isPending,
    isError
  };
};

export const useEditUserPassword = () => {
  const queryClient = useQueryClient();
  const { openNotify } = useBaseModals();
  const userId = localStorage.getItem("userId");

  const {
    mutate: editUserPassword,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editUserPassword"],
    mutationFn: async () => {
      const result = updateUserPasswordSchema.safeParse(updateUserForm.value);
      if (!result.success) {
        applyZodErrors(result.error, updateUserFormErrorMessages);
        throw result.error;
      }

      return await handler(`/password/${userId}`, {
        method: "POST",
        body: JSON.stringify({
          oldPassword: updateUserForm.value.oldPassword,
          newPassword: updateUserForm.value.newPassword,
        }),
      });
    },

    onSuccess: async () => {
      clearUpdateUserFormPassword();

      await queryClient.invalidateQueries({ queryKey: ["user"] });

      await openNotify({ variant: "password", state: "success" });
    },

    onError: (err) => {
      applyErrors(err, updateUserFormErrorMessages);

      console.error(`Failed to the change password:`, err);
    },
  });

  return {
    editUserPassword,
    isPending,
    isError,
  };
};
