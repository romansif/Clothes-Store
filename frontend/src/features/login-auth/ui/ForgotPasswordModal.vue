<template>
  <div
      class="font-raleway fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
  >
    <div class="flex flex-col gap-10 w-150 rounded-xl bg-[#111111] shadow-xl p-8">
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
        <button class="text-[#7f8696] text-sm cursor-pointer border-b-2 border-[#7f8696] w-fit transition duration-400 hover:scale-110">
          {{ t("auth.forgotPasswordForm.backToLogin") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { SendCodeForm, VerifyCodeForm, ResetPasswordForm } from "@/features/login-auth"
import { forgotPasswordStep } from "@/features/login-auth/model/login-auth.refs";

const { t } = useI18n()
</script>

