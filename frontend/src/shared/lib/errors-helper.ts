import { watch } from "vue";
import type { Ref } from "vue";
import type { ZodError } from "zod";

import { ApiError } from "@/shared/api/http";

export const applyErrors = <T extends object>(err: unknown, formErrorMessages: Ref<T>) => {
  if (!(err instanceof ApiError)) return;

  const errors = err.response?.errors;
  if (!errors) return;

  const messages = formErrorMessages.value as Record<string, string>;

  Object.keys(messages).forEach((field) => {
    const errorEntry = Object.entries(errors).find(
        ([key]) => key === field || key.startsWith(`${field}[`) || key.startsWith(`${field}.`),
    );

    messages[field] = errorEntry?.[1] || "";
  });
};

export const applyZodErrors = <T extends object>(errors: ZodError, formErrorMessages: Ref<T>) => {
  const messages = formErrorMessages.value as Record<string, string>;

  errors.issues.forEach((issue) => {
    const field = issue.path[0];

    if (typeof field !== "string") return;

    if (!messages[field]) {
      messages[field] = issue.message;
    }
  });
};

export const refClearErrorsOnChange = <T extends object>(
    form: Ref<T>,
    formErrorMessages: Ref<Partial<Record<keyof T, string>>>,
) => {
  (Object.keys(form.value) as Array<keyof T>).forEach((field) => {
    watch(
        () => form.value[field],
        () => {
          formErrorMessages.value[field] = "";
        },
    );
  });
};

export const reactiveClearErrorsOnChange = (
  form: Record<string, unknown>,
  formErrorMessages: Ref<Partial<Record<string, string | undefined>>>,
) => {
  Object.keys(form).forEach((field) => {
    if (!(field in formErrorMessages.value)) return;

    watch(
      () => form[field as keyof typeof form],
      () => {
        formErrorMessages.value[field] = "";
      },
      { deep: true },
    );
  });
};
