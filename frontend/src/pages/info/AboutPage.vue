<template>
  <div class="flex flex-col gap-10 px-5 py-8 sm:gap-15 sm:px-10 sm:py-10 md:px-11 lg:px-12">
    <div class="flex flex-col gap-5">
      <h1 class="text-4xl font-extrabold sm:text-6xl">{{ t("footer.about") }}</h1>
      <p class="max-w-180 text-base font-medium text-[#A3A3A3] sm:text-xl">{{ t("info.about.aboutHint") }}</p>
    </div>
    <div class="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-25">
      <div class="w-full max-w-150 rounded-xl bg-[#151515] lg:h-80 lg:w-150">
        <img :src="collection" alt="" class="rounded-2xl" />
      </div>
      <div class="flex flex-col gap-5">
        <h2 class="text-2xl font-extrabold sm:text-4xl">{{ t("info.about.ourHistory") }}</h2>
        <p class="max-w-180 text-base font-medium text-[#A3A3A3] sm:text-xl">{{ t("info.about.history") }}</p>
        <p class="max-w-180 text-base font-medium text-[#A3A3A3] sm:text-xl">{{ t("info.about.historyDifference") }}</p>
      </div>
    </div>
    <ul class="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 border-b border-white/30 pb-15">
      <li v-for="item in CHERISH" class="flex min-h-45 flex-col gap-2.5 rounded-xl border border-white/30 px-6 py-5 sm:px-10">
        <span class="text-lg font-semibold text-[#A3A3A3]">
          {{ t(item.name) }}
        </span>
        <h2 class="font-dm-sans text-xl">
          {{ t(item.text) }}
        </h2>
      </li>
    </ul>
    <div class="flex flex-col items-start justify-between gap-5 pb-15 sm:flex-row sm:items-center">
      <h2 class="text-2xl font-extrabold sm:text-4xl">{{ t("info.about.remainQuestion") }}</h2>
      <UiButton :name="t('footer.nfc')" variant="nearField" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { UiButton } from "@/shared/ui/button";

import collection from "@/assets/photos/season-catalogs/collection.webp";

const { t } = useI18n();

const CHERISH = [
  { name: "info.about.quality", text: "info.about.qualityText" },
  { name: "info.about.minimalistic", text: "info.about.minimalisticText" },
  { name: "info.about.service", text: "info.about.serviceText" },
];
</script>
