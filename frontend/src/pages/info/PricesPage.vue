<template>
  <div class="flex flex-col gap-10 px-5 py-8 sm:gap-15 sm:px-10 sm:py-10 md:px-11 lg:px-12">
    <div class="flex flex-col gap-5">
      <h1 class="text-4xl font-extrabold sm:text-6xl">{{ t("footer.pricing") }}</h1>
      <p class="max-w-180 text-base font-medium text-[#A3A3A3] sm:text-xl">{{ t("info.aboutPrices.pricesHint") }}</p>
    </div>
    <div class="flex flex-col gap-10 pb-10">
      <h2 class="border-b border-white/30 pb-6 text-2xl font-extrabold sm:pb-10 sm:text-4xl">{{ t("info.aboutPrices.catalog") }}</h2>
      <ul class="flex flex-col gap-8 sm:gap-15">
        <li v-for="item in CATALOG" class="flex items-center justify-between gap-4 border-b border-white/30 pb-6 sm:pb-10">
          <h3 class="text-lg font-bold sm:text-2xl">
            {{ t(item.name) }}
          </h3>
          <span class="font-dm-sans shrink-0 text-lg text-[#A3A3A3] sm:text-2xl">
            {{ t(item.price) }}
          </span>
        </li>
      </ul>
    </div>
    <div class="flex flex-col gap-10">
      <h2 class="text-2xl font-extrabold sm:text-4xl">{{ t("info.aboutPrices.delivery") }}</h2>
      <ul class="flex flex-col gap-6 border-b border-white/30 pb-10 sm:flex-row sm:items-center sm:gap-15 sm:pb-15">
        <li
          v-for="item in DELIVERY"
          class="flex min-h-45 w-full flex-col gap-5 rounded-xl border border-white/30 px-6 py-5 sm:px-10"
        >
          <span class="text-xl font-semibold text-[#A3A3A3]">
            {{ t(item.name) }}
          </span>
          <h2 class="font-dm-sans text-3xl sm:text-4xl">
            {{ t(item.price) }}
          </h2>
          <span class="text-xl font-medium text-[#A3A3A3]">
            {{ t(item.text) }}
          </span>
        </li>
      </ul>
    </div>
    <div class="flex flex-col items-start justify-between gap-5 pb-15 sm:flex-row sm:items-center">
      <h2 class="text-2xl font-extrabold sm:text-4xl">{{ t("info.aboutPrices.exactPrice") }}</h2>
      <UiButton :name="t('footer.nfc')" variant="nearField" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();

const CATALOG = [
  { name: "info.aboutPrices.outerWear", price: "info.aboutPrices.outerWearPrice" },
  { name: "info.aboutPrices.underWear", price: "info.aboutPrices.underWearPrice" },
  { name: "info.aboutPrices.trousers&jeans", price: "info.aboutPrices.trousers&jeansPrice" },
  { name: "info.aboutPrices.shoes", price: "info.aboutPrices.shoesPrice" },
];

const DELIVERY = [
  { name: "info.aboutPrices.standard", price: "info.aboutPrices.standardPrice", text: "info.aboutPrices.standardTerm" },
  { name: "info.aboutPrices.express", price: "info.aboutPrices.expressPrice", text: "info.aboutPrices.expressTerm" },
];
</script>
