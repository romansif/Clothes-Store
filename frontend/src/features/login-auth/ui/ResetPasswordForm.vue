<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import { useResetPassword } from "@/features/login-auth";
import { useResetPasswordFormStore } from "@/entities/login";
import { UiInput } from "@/shared/ui/input";
import { UiButton } from "@/shared/ui/button";

import maki_arrow from "@/assets/icons/arrows/right-short-arrow.svg";

const { t } = useI18n();
const store = useResetPasswordFormStore();
const { resetPassword, isPending } = useResetPassword();

clearErrorsOnChange(store.resetPasswordForm, store.resetPasswordErrors);
</script>

<template>
  <form action="" class="flex flex-col gap-5" @submit.prevent="resetPassword()">
    <div class="flex flex-col gap-2.5">
      <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t("auth.forgotPasswordForm.password") }}
      </label>
      <UiInput
        v-model="store.resetPasswordForm.password"
        variant="forgotPassword"
        :placeholder="t('auth.forgotPasswordForm.passwordPh')"
        :error-message="store.resetPasswordErrors.password"
      />
    </div>
    <div class="relative cursor-pointer duration-400 hover:scale-105">
      <UiButton :name="t('auth.forgotPasswordForm.resetPassword')" type="submit" tone="inkBase" :loading="isPending" class="p-4 text-start font-medium" />
      <img :src="maki_arrow" alt="" loading="lazy" class="absolute top-4.5 left-58 w-6.25 sm:left-120" />
    </div>
  </form>
</template>
