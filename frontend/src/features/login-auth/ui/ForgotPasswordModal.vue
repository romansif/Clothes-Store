<template>
  <div
      class="font-raleway fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
  >
    <div class="flex flex-col gap-5 w-150 rounded-xl bg-[#111111] shadow-xl p-8">
      <div class="flex flex-col text-3xl font-bold">
        <h1 class="text-white">{{ t("auth.forgotPasswordForm.forgot") }}</h1>
        <h2 class="text-[#A3A3A3]">{{ t("auth.forgotPasswordForm.password?") }}</h2>
      </div>
      <span class="text-[#b4bacb]">{{ t("auth.forgotPasswordForm.forgotPasswordHint") }}</span>
      <SendCodeForm v-if="forgotPasswordStep === 'sendCode'"/>
      <VerifyCodeForm v-else-if="forgotPasswordStep === 'verifyCode'"
                      v-model="verifyCodeForm.otpCode"
                      :error="isError"
                      @complete="verifyCode()" />
      <ResetPasswordForm v-else-if="forgotPasswordStep === 'resetPassword'" />
      <button class="text-[#7f8696]"></button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useVerifyCode } from "@/features/login-auth";
import { refClearErrorsOnChange } from "@/shared/lib";
import {
  sendCodeForm, sendCodeFormErrorMessages,
  verifyCodeForm, verifyCodeFormErrorMessage,
  resetPasswordForm, resetPasswordFormErrorMessage
} from "@/entities/login";
import { SendCodeForm, VerifyCodeForm, ResetPasswordForm} from "@/features/login-auth"
import { forgotPasswordStep } from "@/features/login-auth/model/login-auth.refs";

const { t } = useI18n()
const { verifyCode, isError } = useVerifyCode()

refClearErrorsOnChange(sendCodeForm, sendCodeFormErrorMessages);
refClearErrorsOnChange(verifyCodeForm, verifyCodeFormErrorMessage);
refClearErrorsOnChange(resetPasswordForm, resetPasswordFormErrorMessage);
</script>

