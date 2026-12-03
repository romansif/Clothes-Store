<template>
  <header class="font-raleway flex flex-col gap-6 xl:flex-row xl:justify-between">
    <div class="flex flex-col">
      <div class="flex flex-col">
        <div class="flex flex-col items-center gap-2 xl:items-start">
          <div class="flex gap-2 font-semibold">
            <router-link :to="{ name: 'shop' }" class="text-[#A3A3A3]">
              {{ t("nav.shop") }}
            </router-link>
            <span>/</span>
            <span v-if="route.name === 'shop/seasons-catalog'">{{ t("nav.seasonal") }}</span>
            <span v-else> New </span>
          </div>
          <h1 v-if="route.name === 'shop/seasons-catalog'" class="text-3xl font-extrabold sm:text-4xl">
            {{ t("nav.inSeasons") }}
          </h1>
          <h1 v-else class="text-4xl font-extrabold">{{ t("nav.newArrivals") }}</h1>
        </div>
      </div>
      <span class="mt-6 max-w-90 text-base text-[#A3A3A3] sm:mt-15 sm:text-xl">{{ t("nav.discoverSeasons") }}</span>
    </div>
    <div class="flex w-full flex-col gap-5 xl:mt-0 xl:h-53.75 xl:w-auto">
      <MainSlideBar />
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";

import { MainSlideBar } from "@/widgets/navigation";

const route = useRoute();

const { t } = useI18n();
</script>
