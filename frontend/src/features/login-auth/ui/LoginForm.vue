<template>
  <div class="flex flex-col gap-4">
    <div class="flex w-full flex-col gap-3">
      <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.emailOrPhone") }}</label>
      <UiInput
        v-model="login.form.email"
        :placeholder="t('auth.placeholder.name')"
        :error-message="useLoginErrorMessage"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <div class="flex" @click.stop>
        <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.password") }}</label>
        <UiButton
          type="button"
          :name="t('auth.forgotPassword')"
          variant="forgotPassword"
          @click.prevent="store.openForgotPassword()"
        />
      </div>
      <div class="relative">
        <UiInput
          v-model="login.form.password"
          :type="auth.password ? 'text' : 'password'"
          placeholder="••••••••"
          :error-message="useLoginErrorMessage"
        />
        <img
          @click="auth.togglePassword()"
          :src="auth.password ? opened : closed"
          alt=""
          :class="[SHOW_PASSWORD_CLASS.login, login.errors.password ? SHOW_PASSWORD_ERROR_CLASS : '']"
        />
      </div>
    </div>
    <div class="flex flex-col gap-3">
      <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.role") }}</label>
      <div class="flex flex-col items-center gap-3 sm:flex-row">
        <LoginRoleInput
          v-model="login.form.role"
          :value="'Buyer'"
          :role="t('roles.buyer')"
          :error-message="login.errors.role"
        />
        <LoginRoleInput
          v-model="login.form.role"
          :value="'Seller'"
          :role="t('roles.seller')"
          :error-message="login.errors.role"
        />
      </div>
      <span v-if="login.errors.role" class="text-xs text-red-600">{{ t(login.errors.role) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAuthPasswordStore } from "@/shared/model";
import { clearErrorsOnChange } from "@/shared/lib";
import { useLoginFormStore } from "@/entities/login";
import { useLoginErrorMessage, useLoginAuthStore } from "@/features/login-auth";
import { UiInput } from "@/shared/ui/input";
import { SHOW_PASSWORD_CLASS, SHOW_PASSWORD_ERROR_CLASS } from "@/shared/ui/auth-form";
import { LoginRoleInput } from "@/shared/ui/auth-form";

import closed from "@/assets/icons/password/closed.webp";
import opened from "@/assets/icons/password/opened.webp";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const store = useLoginAuthStore()
const login = useLoginFormStore()
const auth = useAuthPasswordStore()

clearErrorsOnChange(login.form, login.errors);
</script>
