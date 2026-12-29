import { useMutation } from "@tanstack/vue-query";

import { nfcSchema, useNfcFormStore, useNfcModalStore } from "@/shared/ui/nfc-modal/index";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";

export const useNfcMailMessage = () => {
  const { openNotify } = useBaseModals();
  const store = useNfcFormStore();
  const modal = useNfcModalStore();

  const {
    mutate: sendMailMessage,
    isPending,
    isSuccess,
    isError,
  } = useMutation({
    mutationKey: ["sendMailMessage"],
    mutationFn: async () => {
      store.resetErrors();

      const result = nfcSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);

        throw new Error("Ошибка валидации письма с вопросом");
      }

      return await handler("/contact", {
        method: "POST",
        body: JSON.stringify({
          name: store.form.name,
          email: store.form.email,
          message: store.form.message,
        }),
      });
    },

    onSuccess: async () => {
      modal.closeNfc();

      await openNotify({ variant: "send-mail", state: "success" });
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "send-mail", state: "error" });
    },
  });

  return {
    sendMailMessage,
    isPending,
    isSuccess,
    isError,
  };
};
