<template>
  <header
    class="font-montserrat flex flex-col items-center gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-10"
  >
    <div class="flex flex-col items-center gap-2 text-center xl:items-start xl:text-left">
      <div class="flex gap-2 font-semibold">
        <router-link :to="{ name: 'shop' }" class="text-[#A3A3A3]">
          {{ t("nav.shop") }}
        </router-link>
        <span>/</span>
        <span v-if="route.name === 'shop/seasons-catalog'">{{ t("nav.seasonal") }}</span>
        <span v-else>New</span>
      </div>
      <h1 class="text-3xl font-extrabold md:text-4xl">
        {{ route.name === "shop/seasons-catalog" ? t("nav.inSeasons") : t("nav.newArrivals") }}
      </h1>
      <span class="mt-4 max-w-90 text-base text-[#A3A3A3] md:text-lg xl:mt-13">
        {{ t("nav.discoverSeasons") }}
      </span>
    </div>
    <div class="flex w-full max-w-230 min-w-0 flex-col xl:flex-1">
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
