<template>
  <div class="flex flex-col gap-4">
    <div class="flex w-full flex-col gap-3">
      <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.emailOrPhone") }}</label>
      <UiInput
        v-model="loginForm.email"
        :placeholder="t('auth.placeholder.name')"
        :error-message="t(useLoginErrorMessage)"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <div class="flex" @click.stop>
        <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.password") }}</label>
        <UiButton
          type="button"
          :name="t('auth.forgotPassword')"
          variant="forgotPassword"
          @click.prevent="openForgotPassword()"
        />
      </div>
      <div class="relative">
        <UiInput
          v-model="loginForm.password"
          :type="showPassword.password ? 'text' : 'password'"
          placeholder="••••••••"
          :error-message="t(useLoginErrorMessage)"
        />
        <img
          @click="togglePassword"
          :src="showPassword.password ? opened : closed"
          alt=""
          :class="[SHOW_PASSWORD_CLASS.login, loginFormErrorMessages.password ? SHOW_PASSWORD_ERROR_CLASS : '']"
        />
      </div>
    </div>
    <div class="flex flex-col gap-3">
      <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.role") }}</label>
      <div class="flex flex-col items-center gap-3 sm:flex-row">
        <LoginRoleInput
          v-model="loginForm.role"
          :value="'Buyer'"
          :role="t('roles.buyer')"
          :error-message="t(loginFormErrorMessages.role)"
        />
        <LoginRoleInput
          v-model="loginForm.role"
          :value="'Seller'"
          :role="t('roles.seller')"
          :error-message="t(loginFormErrorMessages.role)"
        />
      </div>
      <span v-if="loginFormErrorMessages.role" class="text-xs text-red-600">{{ t(loginFormErrorMessages.role) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { showPassword } from "@/shared/model";
import { refClearErrorsOnChange, togglePassword } from "@/shared/lib";
import { loginForm, loginFormErrorMessages } from "@/entities/login";
import { openForgotPassword, useLoginErrorMessage } from "@/features/login-auth";
import { UiInput } from "@/shared/ui/input";
import { SHOW_PASSWORD_CLASS, SHOW_PASSWORD_ERROR_CLASS } from "@/shared/ui/auth-form";
import { LoginRoleInput } from "@/shared/ui/auth-form";

import closed from "@/assets/icons/password/closed.webp";
import opened from "@/assets/icons/password/opened.webp";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();

refClearErrorsOnChange(loginForm, loginFormErrorMessages);
</script>
