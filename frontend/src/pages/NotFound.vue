<template>
  <div class="flex flex-col h-screen bg-black font-[Montserrat] text-white">
    <InfoNavBar />
    <div class="flex flex-1 justify-center items-center">
      <router-link :to="{ name: 'home' }">
        <div class="flex flex-col items-center justify-center gap-10">
          <div class="text-[130px] leading-[0.9] font-black text-[#1f1f1f] sm:text-[250px] md:text-[300px]">
            404
          </div>
          <h2 class="text-2xl sm:text-4xl md:text-6xl font-bold">{{ t("common.pageNotFound") }}</h2>
          <p class="w-full text-lg text-center font-medium text-[#A3A3A3] break-after-all sm:text-xl md:text-2xl lg:w-200">
            {{ t("common.pageNotFoundHint") }}
          </p>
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
