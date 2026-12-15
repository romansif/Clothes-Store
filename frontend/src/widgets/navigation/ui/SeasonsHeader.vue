<template>
  <header
    class="font-montserrat flex flex-col items-center gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-10"
  >
    <template v-for="season in SEASONS_CATALOG" :key="t(season.id)">
      <div v-if="route.name === season.route" class="flex flex-col items-center xl:items-start">
        <div class="flex flex-col items-center xl:items-start">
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
            <h1 class="text-center text-3xl font-extrabold md:text-4xl">
              {{ t(season.slogan) }}
            </h1>
          </div>
          <span class="mt-4 max-w-108 text-[#A3A3A3] md:text-lg xl:mt-13">
            {{ t(season.text) }}
          </span>
        </div>
      </div>
    </template>
    <div class="flex w-full max-w-230 min-w-0 flex-col xl:flex-1">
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
