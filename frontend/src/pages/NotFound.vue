<template>
  <div class="h-screen bg-black font-[Montserrat] text-white">
    <InfoNavBar />
    <div class="my-25 flex justify-center">
      <router-link :to="{ name: 'home' }">
        <div class="flex flex-col items-center justify-center gap-10">
          <div class="text-[300px] leading-[0.9] font-black text-[#1f1f1f]" aria-hidden="true">404</div>
          <h2 class="text-6xl font-bold">{{ t("common.pageNotFound") }}</h2>
          <p class="w-200 text-center text-2xl font-medium text-[#A3A3A3]">{{ t("common.pageNotFoundHint") }}</p>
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
