<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useLoginAuthStore } from "@/features/login-auth";
import { SendCodeForm, VerifyCodeForm, ResetPasswordForm } from "@/features/login-auth";
import { UiButton } from "@/shared/ui/button";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();

const store = useLoginAuthStore();
</script>

<template>
  <BaseModal panel-class="flex w-full h-full flex-col gap-15 bg-[#111111] p-8 sm:gap-10 md:w-150 md:h-fit md:rounded-xl">
    <div class="flex flex-col sm:gap-2.5">
      <div class="flex flex-col text-3xl font-bold">
        <h1 class="text-white">{{ t("auth.forgotPasswordForm.forgot") }}</h1>
        <h2 class="text-[#6B6B6B]">{{ t("auth.forgotPasswordForm.password?") }}</h2>
      </div>
      <span class="text-[#b4bacb]">{{ t("auth.forgotPasswordForm.forgotPasswordHint") }}</span>
    </div>
    <Transition name="notify" mode="out-in">
      <SendCodeForm v-if="store.forgotPasswordStep === 'sendCode'" />
      <VerifyCodeForm v-else-if="store.forgotPasswordStep === 'verifyCode'" />
      <ResetPasswordForm v-else-if="store.forgotPasswordStep === 'resetPassword'" />
    </Transition>
    <div class="flex justify-center">
      <UiButton
        :name="t('auth.forgotPasswordForm.backToLogin')"
        @click="store.closeForgotPassword()"
        tone="plain"
        class="w-fit rounded-none border-b-2 border-[#7f8696] text-sm font-normal text-[#7f8696]"
      />
    </div>
  </BaseModal>
</template>
