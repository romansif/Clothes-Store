<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useNfcModalStore } from "@/shared/ui/nfc-modal";
import { useUserData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";

import collection from "@/assets/photos/season-catalogs/collection.webp";

const { t } = useI18n();
const modal = useNfcModalStore();
const { user } = useUserData();

const CHERISH = [
  { name: "info.about.quality", text: "info.about.qualityText" },
  { name: "info.about.minimalistic", text: "info.about.minimalisticText" },
  { name: "info.about.service", text: "info.about.serviceText" },
];
</script>

<template>
  <div class="flex flex-col gap-15 px-10 py-10 md:px-11 lg:px-12">
    <div class="flex flex-col gap-5">
      <h1 class="text-3xl font-extrabold md:text-6xl">{{ t("footer.about") }}</h1>
      <p class="w-60 text-xl font-medium text-[#6B6B6B] sm:w-120 md:w-180">{{ t("info.about.aboutHint") }}</p>
    </div>
    <div class="flex flex-col gap-25 xl:flex-row xl:items-center">
      <div class="aspect-15/8 w-full max-w-150 shrink-0 overflow-hidden rounded-2xl bg-[#151515] xl:w-150">
        <img :src="collection" alt="" loading="eager" class="h-full w-full object-cover transition duration-500 hover:scale-105" />
      </div>
      <div class="flex flex-col gap-5">
        <h2 class="text-4xl font-extrabold">{{ t("info.about.ourHistory") }}</h2>
        <p class="w-60 text-xl font-medium text-[#6B6B6B] sm:w-120 md:w-180">{{ t("info.about.history") }}</p>
        <p class="w-60 text-xl font-medium text-[#6B6B6B] sm:w-120 md:w-180">{{ t("info.about.historyDifference") }}</p>
      </div>
    </div>
    <ul class="grid grid-cols-1 gap-5 border-b border-white/30 pb-10 md:grid-cols-3 lg:gap-10 lg:pb-15">
      <li v-for="item in CHERISH" :key="item.name" class="flex min-h-45 flex-col gap-2.5 rounded-xl border border-white/30 p-5 xl:px-10">
        <span class="text-base font-semibold text-[#6B6B6B] md:text-lg">
          {{ t(item.name) }}
        </span>
        <h2 class="break-after-all font-montserrat text-lg md:text-xl">
          {{ t(item.text) }}
        </h2>
      </li>
    </ul>
    <div class="flex flex-col gap-15 pb-15 md:flex-row md:items-center md:justify-between">
      <h2 class="text-4xl font-extrabold">{{ t("info.about.remainQuestion") }}</h2>
      <UiButton v-if="user?.role !== 'Seller'" :name="t('footer.nfc')" @click="modal.openNfc()" tone="info" class="w-fit px-8 py-4" />
    </div>
  </div>
</template>
