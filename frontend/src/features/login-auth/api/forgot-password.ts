import { useMutation } from "@tanstack/vue-query";
import {
    clearForgotPasswordForm,
    clearForgotPasswordFormMessages,
} from "@/features/login-auth/lib/clear-login-form";
import {
    sendCodeForm, sendCodeFormErrorMessages, sendCodeSchema,
    verifyCodeForm, verifyCodeFormErrorMessage,
    resetPasswordForm, resetPasswordFormErrorMessage, resetPasswordSchema
} from "@/entities/login";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";
import { forgotPassword } from "@/features/login-auth";
import { handler } from "@/shared/api";
import {forgotPasswordStep} from "@/features/login-auth/model/login-auth.refs";

const { openNotify } = useBaseModals()

export const useSendCode = () => {
    const {
        mutate: sendCode,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationKey: ["sendCode"],
        mutationFn: async () => {
            clearForgotPasswordFormMessages()

            const result = sendCodeSchema.safeParse(sendCodeForm.value);
            if (!result.success) {
                applyZodErrors(result.error, sendCodeFormErrorMessages);

                throw new Error("Ошибка валидации авторизации");
            }

            return await handler('/auth/password/send-code', {
                method: "POST",
                body: JSON.stringify({
                    name: sendCodeForm.value.name,
                    email: sendCodeForm.value.emailOrPhone
                })
            })

        },

        onSuccess: () => {
            forgotPasswordStep.value = "verifyCode"
        },

        onError: async (err) => {
            applyErrors(err, sendCodeFormErrorMessages);
        },
    })

    return {
        sendCode,
        isPending,
        isSuccess,
        isError
    }
}

export const useVerifyCode = () => {
    const {
        mutate: verifyCode,
        isPending,
        isSuccess,
        isError
    } = useMutation({
        mutationKey: ["verifyCode"],
        mutationFn: async () => {
            clearForgotPasswordFormMessages()

            return await handler('/auth/password/verify-code', {
                method: "POST",
                body: JSON.stringify({
                    name: sendCodeForm.value.name,
                    email: sendCodeForm.value.emailOrPhone,
                    code: verifyCodeForm.value.otpCode
                })
            })
        },

        onSuccess: () => {
            forgotPasswordStep.value = "resetPassword"
        },

        onError: async (err) => {
            applyErrors(err, verifyCodeFormErrorMessage);
        },
    })

    return {
        verifyCode,
        isPending,
        isSuccess,
        isError
    }
}

export const useResetPassword = () => {
    const {
        mutate: resetPassword,
        isPending,
        isError
    } = useMutation({
        mutationKey: ["resetPassword"],
        mutationFn: async () => {
            clearForgotPasswordFormMessages()

            const result = resetPasswordSchema.safeParse(resetPasswordForm.value);
            if (!result.success) {
                applyZodErrors(result.error, resetPasswordFormErrorMessage);

                throw new Error("Ошибка валидации авторизации");
            }

            return await handler('/auth/password/reset', {
                method: "POST",
                body: JSON.stringify({
                    name: sendCodeForm.value.name,
                    email: sendCodeForm.value.emailOrPhone,
                    password: resetPasswordForm.value.password,
                    code: verifyCodeForm.value.otpCode
                })
            })
        },

        onSuccess: async () => {
            clearForgotPasswordForm()

            await openNotify({ variant: "login", state: "success" });

            forgotPassword.value = false

            forgotPasswordStep.value = ""
        },

        onError: async (err) => {
            await openNotify({ variant: "login", state: "error" });

            applyErrors(err, resetPasswordFormErrorMessage);
        },
    })

    return {
        resetPassword,
        isPending,
        isError
    }
}