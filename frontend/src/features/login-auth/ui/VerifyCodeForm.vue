<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import { useResetPasswordFormStore } from "@/entities/login";
import { OtpInput } from "@/shared/ui/otp-input";
import { useVerifyCode } from "@/features/login-auth";

const { t } = useI18n();
const store = useResetPasswordFormStore();
const { verifyCode } = useVerifyCode()

clearErrorsOnChange(store.verifyCodeForm, store.verifyCodeErrors);
</script>

<template>
  <form class="flex flex-1 flex-col items-center justify-center gap-5 sm:gap-2.5">
    <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
      {{ t("auth.forgotPasswordForm.code") }}
    </label>
    <OtpInput v-model="store.verifyCodeForm.otpCode"
              :error-message="store.verifyCodeErrors.otpCode"
              :autofocus="store.verifyCodeForm.otpCode.length > 0"
              @complete="() => verifyCode()" />
  </form>
</template>
