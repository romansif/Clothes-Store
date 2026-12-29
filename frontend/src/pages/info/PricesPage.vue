<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useNfcModalStore } from "@/shared/ui/nfc-modal";
import { useUserData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const modal = useNfcModalStore();
const { user } = useUserData();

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

<template>
  <div class="flex flex-col gap-15 px-10 py-10 md:px-11 lg:px-12">
    <div class="flex flex-col gap-5">
      <h1 class="text-3xl font-extrabold md:text-6xl">{{ t("footer.pricing") }}</h1>
      <p class="w-60 text-xl font-medium text-[#6B6B6B] sm:w-120 md:w-180">{{ t("info.aboutPrices.pricesHint") }}</p>
    </div>
    <div class="flex flex-col gap-10 pb-5 md:pb-10">
      <h2 class="border-b border-white/30 pb-5 text-2xl font-extrabold md:pb-10 md:text-4xl">
        {{ t("info.aboutPrices.catalog") }}
      </h2>
      <ul class="flex flex-col gap-5 md:gap-15">
        <li
          v-for="item in CATALOG"
          :key="item.name"
          class="flex flex-col gap-2.5 border-b border-white/30 pb-5 md:flex-row md:items-center md:justify-between md:pb-10"
        >
          <h3 class="text-xl font-bold md:text-2xl">
            {{ t(item.name) }}
          </h3>
          <span class="font-montserrat text-xl text-[#6B6B6B] md:text-2xl">
            {{ t(item.price) }}
          </span>
        </li>
      </ul>
    </div>
    <div class="flex flex-col gap-10">
      <h2 class="text-2xl font-extrabold md:text-4xl">{{ t("info.aboutPrices.delivery") }}</h2>
      <ul class="flex flex-col items-center gap-15 border-b border-white/30 pb-15 md:flex-row md:justify-between">
        <li
          v-for="item in DELIVERY"
          :key="item.name"
          class="flex h-45 w-full flex-col gap-5 rounded-xl border border-white/30 p-5 lg:px-10"
        >
          <span class="text-lg font-semibold text-[#6B6B6B] lg:text-xl">
            {{ t(item.name) }}
          </span>
          <h2 class="font-montserrat text-2xl lg:text-4xl">
            {{ t(item.price) }}
          </h2>
          <span class="text-lg font-medium text-[#6B6B6B] lg:text-xl">
            {{ t(item.text) }}
          </span>
        </li>
      </ul>
    </div>
    <div class="flex flex-col gap-15 pb-15 md:flex-row md:items-center md:justify-between">
      <h2 class="text-4xl font-extrabold">{{ t("info.aboutPrices.exactPrice") }}</h2>
      <UiButton v-if="user?.role !== 'Seller'" :name="t('footer.nfc')" @click="modal.openNfc()" tone="info" class="w-fit px-8 py-4" />
    </div>
  </div>
</template>
