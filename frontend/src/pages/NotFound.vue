<template>
  <div class="h-screen bg-black font-[Montserrat] text-white">
    <InfoNavBar />
    <div class="flex justify-center my-25">
      <router-link :to="{ name: 'home' }">
        <div class="flex flex-col items-center justify-center gap-10">
          <div class="text-[300px] font-black leading-[0.9] text-[#1f1f1f]" aria-hidden="true">404</div>
          <h2 class="text-6xl font-bold">{{ t("common.pageNotFound") }}</h2>
          <p class="text-2xl font-medium text-[#A3A3A3] w-200 text-center">{{ t("common.pageNotFoundHint") }}</p>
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
