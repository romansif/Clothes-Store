<template>
  <div class="font-raleway flex justify-center px-4 py-10 sm:py-46">
    <div
      class="flex w-full max-w-87.5 flex-col items-center justify-between gap-6 rounded-xl bg-white px-5 py-8 sm:max-w-150 sm:flex-row sm:px-12 md:max-w-175 lg:max-w-237.5 xl:max-w-175"
    >
      <div class="flex flex-col items-center gap-4">
        <img :src="not_avatar" alt="" class="w-20 rounded-full" />
      </div>
      <div class="flex flex-wrap justify-center gap-4 font-medium sm:gap-10">
        <router-link :to="{ name: 'signIn' }" class="transition duration-400 hover:scale-108">
          <span class="rounded-xl border border-gray-300 px-12 py-3">{{ t("nav.login") }}</span>
        </router-link>
        <router-link :to="{ name: 'signUp' }" class="transition duration-400 hover:scale-108">
          <span class="rounded-xl border border-gray-300 px-5 py-3">{{ t("nav.registration") }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

import not_avatar from "@/assets/icons/nav/default-avatar.webp";

const { t } = useI18n();
</script>
