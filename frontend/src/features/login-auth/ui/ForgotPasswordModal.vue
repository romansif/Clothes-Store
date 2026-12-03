<template>
  <div class="font-raleway fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.5)]">
    <div class="flex max-h-[90vh] w-full max-w-150 flex-col gap-6 overflow-y-auto rounded-xl bg-[#111111] p-5 shadow-xl sm:gap-10 sm:p-8">
      <div class="flex flex-col gap-2.5">
        <div class="flex flex-col text-3xl font-bold">
          <h1 class="text-white">{{ t("auth.forgotPasswordForm.forgot") }}</h1>
          <h2 class="text-[#A3A3A3]">{{ t("auth.forgotPasswordForm.password?") }}</h2>
        </div>
        <span class="text-[#b4bacb]">{{ t("auth.forgotPasswordForm.forgotPasswordHint") }}</span>
      </div>
      <Transition name="notify" mode="out-in">
        <SendCodeForm v-if="forgotPasswordStep === 'sendCode'" />
        <VerifyCodeForm v-else-if="forgotPasswordStep === 'verifyCode'" />
        <ResetPasswordForm v-else-if="forgotPasswordStep === 'resetPassword'" />
      </Transition>
      <div class="flex justify-center">
        <UiButton :name="t('auth.forgotPasswordForm.backToLogin')"
                  variant="backToSignIn"
                  @click="closeForgotPassword()" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { closeForgotPassword } from "@/features/login-auth"
import { SendCodeForm, VerifyCodeForm, ResetPasswordForm } from "@/features/login-auth"
import { forgotPasswordStep } from "@/features/login-auth/model/login-auth.refs";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n()
</script>

