import { useMutation } from "@tanstack/vue-query";

import { useLoginAuthStore } from "@/features/login-auth";
import { resetPasswordSchema, sendCodeSchema, useResetPasswordFormStore } from "@/entities/auth-form";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";

export const useSendCode = () => {
  const { openNotify } = useBaseModals();
  const store = useResetPasswordFormStore();
  const login = useLoginAuthStore();

  const {
    mutate: sendCode,
    isPending,
    isSuccess,
    isError,
  } = useMutation({
    mutationKey: ["sendCode"],
    mutationFn: async () => {
      store.resetSendCodeErrors();

      const result = sendCodeSchema.safeParse(store.sendCodeForm);
      if (!result.success) {
        applyZodErrors(result.error, store.sendCodeErrors);

        throw new Error("Ошибка валидации авторизации");
      }

      return await handler("/auth/password/send-code", {
        method: "POST",
        body: JSON.stringify({
          name: store.sendCodeForm.name,
          email: store.sendCodeForm.emailOrPhone,
        }),
      });
    },

    onSuccess: async () => {
      login.forgotPasswordStep = "verifyCode";

      await openNotify({ variant: "send-code", state: "success" });
    },

    onError: async (err) => {
      applyErrors(err, store.sendCodeErrors);

      await openNotify({ variant: "send-code", state: "error" });
    },
  });

  return {
    sendCode,
    isPending,
    isSuccess,
    isError,
  };
};

export const useVerifyCode = () => {
  const { openNotify } = useBaseModals();
  const store = useResetPasswordFormStore();
  const login = useLoginAuthStore();

  const {
    mutate: verifyCode,
    isPending,
    isSuccess,
    isError,
  } = useMutation({
    mutationKey: ["verifyCode"],
    mutationFn: async () => {
      store.resetVerifyCodeErrors();

      return await handler("/auth/password/verify-code", {
        method: "POST",
        body: JSON.stringify({
          name: store.sendCodeForm.name,
          email: store.sendCodeForm.emailOrPhone,
          code: store.verifyCodeForm.otpCode,
        }),
      });
    },

    onSuccess: async () => {
      login.forgotPasswordStep = "resetPassword";

      await openNotify({ variant: "verify-code", state: "success" });
    },

    onError: async (err) => {
      applyErrors(err, store.verifyCodeErrors);

      await openNotify({ variant: "verify-code", state: "error" });
    },
  });

  return {
    verifyCode,
    isPending,
    isSuccess,
    isError,
  };
};

export const useResetPassword = () => {
  const { openNotify } = useBaseModals();
  const store = useResetPasswordFormStore();
  const login = useLoginAuthStore();

  const {
    mutate: resetPassword,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["resetPassword"],
    mutationFn: async () => {
      store.resetResetPasswordErrors();

      const result = resetPasswordSchema.safeParse(store.resetPasswordForm);
      if (!result.success) {
        applyZodErrors(result.error, store.resetPasswordErrors);

        throw new Error("Ошибка валидации авторизации");
      }

      return await handler("/auth/password/reset", {
        method: "POST",
        body: JSON.stringify({
          name: store.sendCodeForm.name,
          email: store.sendCodeForm.emailOrPhone,
          password: store.resetPasswordForm.password,
          code: store.verifyCodeForm.otpCode,
        }),
      });
    },

    onSuccess: async () => {
      store.resetResetPassword();

      await openNotify({ variant: "reset-password", state: "success" });

      login.forgotPassword = false;
      login.forgotPasswordStep = "sendCode";
    },

    onError: async (err) => {
      applyErrors(err, store.resetPasswordErrors);

      await openNotify({ variant: "reset-password", state: "error" });
    },
  });

  return {
    resetPassword,
    isPending,
    isError,
  };
};
