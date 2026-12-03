<template>
  <header class="font-raleway flex justify-between">
    <template v-for="season in SEASONS_CATALOG" :key="t(season.id)">
      <div v-if="route.name === season.route" class="flex flex-col">
        <div class="flex flex-col">
          <div class="flex flex-col items-center gap-2 xl:items-start">
            <div class="flex gap-2 font-semibold">
              <router-link :to="{ name: 'shop/seasons-catalog' }" class="text-[#A3A3A3]">
                {{ t("nav.seasonal") }}
              </router-link>
              <span>/</span>
              <span>
                {{ t(season.name) }}
              </span>
            </div>
            <h1 class="text-3xl font-extrabold sm:text-4xl">
              {{ t(season.slogan) }}
            </h1>
          </div>
          <span class="mt-6 max-w-108 text-base text-[#A3A3A3] sm:mt-15 sm:text-xl">
            {{ t(season.text) }}
          </span>
        </div>
      </div>
    </template>
    <div class="mt-12 flex h-10 flex-col gap-5 sm:h-35 xl:mt-0 xl:h-53.75">
      <MainSlideBar />
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { MainSlideBar } from "@/widgets/navigation";
import { SEASONS_CATALOG } from "@/shared/model";

const route = useRoute();

const { t } = useI18n();
</script>
