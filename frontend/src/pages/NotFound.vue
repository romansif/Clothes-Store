<template>
  <div class="min-h-screen bg-black font-[Montserrat] text-white">
    <InfoNavBar />
    <div class="my-10 flex justify-center px-4 sm:my-25">
      <router-link :to="{ name: 'home' }">
        <div class="flex flex-col items-center justify-center gap-6 sm:gap-10">
          <div class="text-[110px] sm:text-[200px] md:text-[300px] font-black leading-[0.9] text-[#1f1f1f]" aria-hidden="true">404</div>
          <h2 class="text-center text-3xl font-bold sm:text-5xl md:text-6xl">{{ t("common.pageNotFound") }}</h2>
          <p class="max-w-200 text-center text-lg font-medium text-[#A3A3A3] sm:text-2xl">{{ t("common.pageNotFoundHint") }}</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from "vue-i18n";
import { InfoNavBar } from "@/widgets/navigation";

const { t } = useI18n();
</script>
