<template>
  <Loading v-if="isPending" />
  <form action="" class="mt-10" @submit.prevent="login()">
    <LoginForm v-if="!showSignSection.signIn" />
    <div class="relative cursor-pointer duration-400 hover:scale-105">
      <UiButton type="submit" variant="login" :name="t('auth.signIn')" />
      <img :src="maki_arrow" alt="" class="absolute top-9.5 left-58 w-6.25 sm:left-83" />
    </div>
  </form>
  <div class="mt-4 flex items-center justify-center gap-2">
    <span class="w-full border border-[#A3A3A3]"></span>
    <span class="w-70 font-medium">{{ t("auth.signInWith") }}</span>
    <span class="w-full border border-[#A3A3A3]"></span>
  </div>
  <div class="mt-3 flex flex-col items-center gap-3">
    <GoogleAuth />
  </div>
  <Transition name="modal">
    <ForgotPasswordModal v-if="forgotPassword" />
  </Transition>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { signIn, showSignSection, forgotPassword } from "@/features/login-auth";
import { GoogleAuth } from "@/features/login-by-google";
import { UiButton } from "@/shared/ui/button";
import { LoginForm, ForgotPasswordModal } from "@/features/login-auth";
import { Loading } from "@/shared/ui/state";

import maki_arrow from "@/assets/icons/arrows/right-short-arrow.svg";

const { t } = useI18n();
const { login, isPending } = signIn();
</script>
