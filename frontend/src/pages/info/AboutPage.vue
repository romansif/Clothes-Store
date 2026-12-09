<template>
  <div class="flex flex-col gap-15 px-10 py-10 md:px-11 lg:px-12">
    <div class="flex flex-col gap-5">
      <h1 class="text-6xl font-extrabold">{{ t("footer.about") }}</h1>
      <p class="w-180 text-xl font-medium text-[#A3A3A3]">{{ t("info.about.aboutHint") }}</p>
    </div>
    <div class="flex items-center gap-25">
      <div class="h-80 w-150 rounded-xl bg-[#151515]">
        <img :src="collection" alt="" class="rounded-2xl" />
      </div>
      <div class="flex flex-col gap-5">
        <h2 class="text-4xl font-extrabold">{{ t("info.about.ourHistory") }}</h2>
        <p class="w-180 text-xl font-medium text-[#A3A3A3]">{{ t("info.about.history") }}</p>
        <p class="w-180 text-xl font-medium text-[#A3A3A3]">{{ t("info.about.historyDifference") }}</p>
      </div>
    </div>
    <ul class="grid grid-cols-3 gap-10 border-b border-white/30 pb-15">
      <li v-for="item in CHERISH" class="flex h-45 flex-col gap-2.5 rounded-xl border border-white/30 px-10 py-5">
        <span class="text-lg font-semibold text-[#A3A3A3]">
          {{ t(item.name) }}
        </span>
        <h2 class="font-montserrat text-xl">
          {{ t(item.text) }}
        </h2>
      </li>
    </ul>
    <div class="flex items-center justify-between pb-15">
      <h2 class="text-4xl font-extrabold">{{ t("info.about.remainQuestion") }}</h2>
      <UiButton v-if="user?.role !== 'Seller'"
                :name="t('footer.nfc')"
                variant="nearField"
                @click="openNfc()" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { openNfc } from "@/shared/ui/nfc-modal";
import { useUserData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";

import collection from "@/assets/photos/season-catalogs/collection.webp";

const { t } = useI18n();
const { user } = useUserData()

const CHERISH = [
  { name: "info.about.quality", text: "info.about.qualityText" },
  { name: "info.about.minimalistic", text: "info.about.minimalisticText" },
  { name: "info.about.service", text: "info.about.serviceText" },
];
</script>
