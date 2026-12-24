<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { signIn, useLoginAuthStore } from "@/features/login-auth";
import { UiButton } from "@/shared/ui/button";
import { GoogleAuth, LoginForm, ForgotPasswordModal } from "@/features/login-auth";
import { Loading } from "@/shared/ui/state";

const { t } = useI18n();
const store = useLoginAuthStore();
const { login, isPending } = signIn();
</script>

<template>
  <Loading v-if="isPending" />
  <form action="" class="mt-4 sm:mt-8" @submit.prevent="login()">
    <LoginForm v-if="!store.signInSection" />
    <UiButton type="submit" :name="t('auth.signIn')" tone="ink" class="px-6 py-3.5 mt-6 font-semibold text-start" />
  </form>
  <div class="flex items-center justify-center gap-4 sm:flex-col sm:justify-start sm:gap-0">
    <div class="mt-2 flex items-center justify-center gap-2 sm:mt-4 sm:gap-4">
      <div class="hidden w-full border border-[#A3A3A3] sm:flex"></div>
      <span class="text-center font-medium sm:w-80">{{ t("auth.signInWith") }}</span>
      <div class="hidden w-full border border-[#A3A3A3] sm:flex"></div>
    </div>
    <div class="mt-2 flex flex-col items-center gap-2">
      <GoogleAuth />
    </div>
  </div>
  <Transition name="modal">
    <ForgotPasswordModal v-if="store.forgotPassword" />
  </Transition>
</template>
