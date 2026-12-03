<template>
  <form action="" class="flex flex-col gap-5" @submit.prevent="sendCode()">
    <div class="flex flex-col gap-2.5">
      <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t('auth.forgotPasswordForm.name')}}
      </label>
      <UiInput v-model="sendCodeForm.name"
               variant="forgotPassword"
               :placeholder="t('auth.forgotPasswordForm.namePh')"
               :error-message="sendCodeFormErrorMessages.name" />
    </div>
    <div class="flex flex-col gap-2.5">
      <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t('auth.forgotPasswordForm.emailOrPhone')}}
      </label>
      <UiInput v-model="sendCodeForm.emailOrPhone"
               variant="forgotPassword"
               :placeholder="t('auth.forgotPasswordForm.emailOrPhonePh')"
               :error-message="sendCodeFormErrorMessages.emailOrPhone" />
    </div>
    <div class="relative cursor-pointer duration-400 hover:scale-105">
      <UiButton :name="t('auth.forgotPasswordForm.sendCode')"
                variant="sendCode"
                type="submit" />
      <img :src="maki_arrow" alt="" class="pointer-events-none absolute top-4.5 right-6 w-6.25" />
    </div>
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { refClearErrorsOnChange } from "@/shared/lib";
import { useSendCode } from "@/features/login-auth";
import { sendCodeForm, sendCodeFormErrorMessages } from "@/entities/login";
import { UiInput } from "@/shared/ui/input";
import { UiButton } from "@/shared/ui/button";

import maki_arrow from "@/assets/icons/arrows/right-short-arrow.svg";

const { t } = useI18n()
const { sendCode } = useSendCode()

refClearErrorsOnChange(sendCodeForm, sendCodeFormErrorMessages);
</script>

