<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import { useSendCode } from "@/features/login-auth";
import { useResetPasswordFormStore } from "@/entities/login";
import { UiInput } from "@/shared/ui/input";
import { UiButton } from "@/shared/ui/button";

import maki_arrow from "@/assets/icons/arrows/right-short-arrow.svg";

const { t } = useI18n();
const store = useResetPasswordFormStore();
const { sendCode, isPending } = useSendCode();

clearErrorsOnChange(store.sendCodeForm, store.sendCodeErrors);
</script>

<template>
  <form action="" class="flex flex-col gap-5" @submit.prevent="sendCode()">
    <div class="flex flex-col gap-2.5">
      <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t("auth.forgotPasswordForm.name") }}
      </label>
      <UiInput
        v-model="store.sendCodeForm.name"
        variant="forgotPassword"
        :placeholder="t('auth.forgotPasswordForm.namePh')"
        :error-message="store.sendCodeErrors.name"
      />
    </div>
    <div class="flex flex-col gap-2.5">
      <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t("auth.forgotPasswordForm.emailOrPhone") }}
      </label>
      <UiInput
        v-model="store.sendCodeForm.emailOrPhone"
        variant="forgotPassword"
        :placeholder="t('auth.forgotPasswordForm.emailOrPhonePh')"
        :error-message="store.sendCodeErrors.emailOrPhone"
      />
    </div>
    <div class="relative cursor-pointer duration-400 hover:scale-105">
      <UiButton :name="t('auth.forgotPasswordForm.sendCode')" type="submit" tone="inkBase" :loading="isPending" class="p-4 text-start font-medium" />
      <img :src="maki_arrow" alt="" loading="lazy" class="absolute top-4.5 left-58 w-6.25 sm:left-120" />
    </div>
  </form>
</template>
