<script setup lang="ts">
import { useI18n } from "vue-i18n";

import not_avatar from "@/assets/icons/nav/default-avatar.webp";
import { ROUTES } from "@/shared/routes";

const { t } = useI18n();
</script>

<template>
  <div class="flex flex-col gap-5 items-center rounded-xl bg-white px-12 py-8 sm:w-150">
    <div class="flex flex-col items-center gap-4">
      <img :src="not_avatar" alt="" loading="lazy" class="w-30 h-30 rounded-full" />
      <h1 class="text-2xl font-bold text-center">{{ t('profile.profileNotSignIn.notSignIn') }}</h1>
      <h2 class="text-lg font-medium text-[#6B6B6B] w-55 text-center sm:w-75">{{ t('profile.profileNotSignIn.notSignInHint') }}</h2>
    </div>
    <div class="flex flex-col gap-2.5 font-medium w-full">
      <router-link :to="{ name: ROUTES.signIn }" class="w-full rounded-xl border bg-black text-white px-12 py-3 text-center transition duration-400 hover:bg-white hover:text-black">
        {{ t("nav.login") }}
      </router-link>
      <router-link :to="{ name: ROUTES.signUp }" class="w-full rounded-xl border px-5 py-3 text-center transition duration-400 hover:text-white hover:bg-black">
        {{ t("nav.registration") }}
      </router-link>
    </div>
  </div>
</template>
