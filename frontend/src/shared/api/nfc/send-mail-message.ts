import { useMutation } from "@tanstack/vue-query";
import { clearNfcFormMessages, closeNfc, nfcForm, nfcFormErrorMessages, nfcSchema } from "@/shared/ui/nfc-modal";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { handler } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";


export const useSendMailMessage = () => {
    const { openNotify } = useBaseModals();

    const {
        mutate: sendMailMessage,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationKey: ["sendMailMessage"],
        mutationFn: async () => {
            clearNfcFormMessages()

            const result = nfcSchema.safeParse(nfcForm.value);
            if (!result.success) {
                applyZodErrors(result.error, nfcFormErrorMessages);

                throw new Error("Ошибка валидации письма с вопросом");
            }

            return await handler('/contact', {
                method: "POST",
                body: JSON.stringify({
                    name: nfcForm.value.name,
                    email: nfcForm.value.email,
                    message: nfcForm.value.message
                }),
            })
        },

        onSuccess: async () => {
            closeNfc()

            await openNotify({ variant: "send-mail", state: "success" });
        },

        onError: async (err) => {
            applyErrors(err, nfcFormErrorMessages);

            await openNotify({ variant: "send-mail", state: "error" });
        }
    })

    return {
        sendMailMessage,
        isPending,
        isSuccess,
        isError
    }
}