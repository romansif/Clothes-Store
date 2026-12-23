<script setup lang="ts">
import { useI18n } from "vue-i18n";

import spinner from "@/assets/icons/loading/spinner.svg";

const { t } = useI18n();
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-[#F0F0F0] font-montserrat">
    <div class="flex flex-col items-center gap-8">
      <h1 class="text-6xl font-semibold tracking-widest text-[#414141] md:text-7xl">
        {{ t("brand.name") }}
      </h1>
      <img :src="spinner" alt="" loading="lazy" class="h-12 w-12" />
      <p class="font-medium text-[#4b5563]">{{ t("common.loading") }}</p>
    </div>
  </div>
</template>
