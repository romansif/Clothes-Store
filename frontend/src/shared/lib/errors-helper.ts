import type { ZodError } from "zod";
import { ApiError } from "@/shared/api";
import { unref, watch, type MaybeRef } from "vue";

type Messages = Record<string, string | undefined>;

export const applyErrors = <T extends object>(err: unknown, formErrorMessages: MaybeRef<T>) => {
  if (!(err instanceof ApiError)) return;

  const errors = err.response?.errors;
  if (!errors) return;

  const messages = unref(formErrorMessages) as Messages;

  Object.keys(messages).forEach((field) => {
    const errorEntry = Object.entries(errors).find(
        ([key]) => key === field || key.startsWith(`${field}[`) || key.startsWith(`${field}.`),
    );

    messages[field] = errorEntry?.[1] || "";
  });
};

export const applyZodErrors = <T extends object>(errors: ZodError, formErrorMessages: MaybeRef<T>) => {
  const messages = unref(formErrorMessages) as Messages;

  errors.issues.forEach((issue) => {
    const field = issue.path[0];
    if (typeof field !== "string") return;

    if (!messages[field]) {
      messages[field] = issue.message;
    }
  });
};

export const clearErrorsOnChange = <F extends object, E extends object>(
    form: MaybeRef<F>,
    formErrorMessages: MaybeRef<E>,
) => {
  const messages = unref(formErrorMessages) as Messages;

  Object.keys(unref(form)).forEach((field) => {
    if (!(field in messages)) return;

    watch(
        () => (unref(form) as Record<string, unknown>)[field],
        () => {
          messages[field] = "";
        },
        { deep: true },
    );
  });
};
