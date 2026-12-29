<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import { useResetPassword } from "@/features/login-auth";
import { useResetPasswordFormStore } from "@/entities/auth-form";
import { UiInput } from "@/shared/ui/input";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const store = useResetPasswordFormStore();
const { resetPassword, isPending } = useResetPassword();

clearErrorsOnChange(store.resetPasswordForm, store.resetPasswordErrors);
</script>

<template>
  <form action="" class="flex flex-1 flex-col justify-center gap-10" @submit.prevent="resetPassword()">
    <div class="flex flex-col gap-5 sm:gap-2.5">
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
    <UiButton
      :name="t('auth.forgotPasswordForm.resetPassword')"
      type="submit"
      tone="inkBase"
      :loading="isPending"
      class="rounded-md p-4 text-start font-medium"
    />
  </form>
</template>
