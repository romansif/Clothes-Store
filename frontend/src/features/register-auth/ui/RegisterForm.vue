<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAuthStore } from "@/shared/model";
import { SHOW_PASSWORD_CLASS, SHOW_PASSWORD_ERROR_CLASS } from "@/shared/ui/auth-form";
import { clearErrorsOnChange } from "@/shared/lib";
import { useRegisterFormStore, registerPhoneInputVariants, registerSelectPhoneCode } from "@/features/register-auth";
import { UiInput } from "@/shared/ui/input";
import { UiPhoneInput } from "@/shared/ui/phone-input";

import closed from "@/assets/icons/password/closed.webp";
import opened from "@/assets/icons/password/opened.webp";

const { t } = useI18n();
const store = useRegisterFormStore();
const auth = useAuthStore();

clearErrorsOnChange(store.form, store.errors);
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex gap-3">
      <div class="flex w-full flex-col gap-3">
        <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.name") }}</label>
        <UiInput v-model="store.form.name" :placeholder="t('auth.placeholder.name')" :error-message="store.errors.name" />
      </div>
      <div class="flex w-full flex-col gap-3">
        <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.surname") }}</label>
        <UiInput v-model="store.form.surName" :placeholder="t('auth.placeholder.surname')" :error-message="store.errors.surName" />
      </div>
    </div>
    <div class="flex flex-col gap-3">
      <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.privatePhone") }}</label>
      <UiPhoneInput
        v-model="store.form.phone"
        :select-class="registerSelectPhoneCode"
        :input-class="registerPhoneInputVariants"
        :error-message="store.errors.phone"
      />
    </div>
    <div class="flex flex-col gap-3 sm:flex-row">
      <div class="flex w-full flex-col gap-3">
        <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.email") }}</label>
        <UiInput
          v-model="store.form.email"
          type="email"
          :placeholder="t('auth.placeholder.email')"
          :error-message="store.errors.email ? store.errors.email : ''"
        />
      </div>
      <div class="flex w-full flex-col gap-3">
        <label class="text-xs font-semibold tracking-wider text-gray-700 uppercase">{{ t("auth.password") }}</label>
        <div class="relative">
          <UiInput
            v-model="store.form.password"
            :type="auth.password ? 'text' : 'password'"
            placeholder="••••••••"
            :error-message="store.errors.password ? store.errors.password : ''"
          />
          <button type="button" :aria-label="t('aria.showPassword')" @click="auth.togglePassword()">
            <img
              :src="auth.password ? opened : closed"
              alt=""
              loading="lazy"
              :class="[SHOW_PASSWORD_CLASS.register, store.errors.password ? SHOW_PASSWORD_ERROR_CLASS : '']"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
