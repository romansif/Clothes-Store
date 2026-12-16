<template>
  <div class="flex h-screen flex-col bg-black font-[Montserrat] text-white">
    <InfoNavBar />
    <div class="flex flex-1 items-center justify-center">
      <router-link :to="{ name: 'home' }">
        <div class="flex flex-col items-center justify-center gap-10">
          <div class="text-[130px] leading-[0.9] font-black text-[#1f1f1f] sm:text-[250px] md:text-[300px]">404</div>
          <h2 class="text-2xl font-bold sm:text-4xl md:text-6xl">{{ t("common.pageNotFound") }}</h2>
          <p
            class="w-full break-after-all text-center text-lg font-medium text-[#A3A3A3] sm:text-xl md:text-2xl lg:w-200"
          >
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
