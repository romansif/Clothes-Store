<template>
  <header class="flex flex-col font-montserrat xl:flex-row xl:gap-30 xl:max-[1440px]:gap-60">
    <div class="flex flex-col">
      <div class="flex flex-col">
        <div class="flex flex-col items-center gap-2 xl:items-start">
          <div class="flex gap-2 font-semibold">
            <router-link :to="{ name: 'home' }" class="text-[#6B6B6B]">
              {{ t("nav.home") }}
            </router-link>
            <span>/</span>
            <span>{{ t("nav.products") }}</span>
          </div>
          <h1 class="text-4xl font-extrabold">{{ t("nav.shopAll") }}</h1>
        </div>
      </div>
      <label class="relative mt-8 w-full xl:w-92.5">
        <img :src="search" alt="" loading="eager" class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
        <input
          v-model="searchForm.form"
          type="text"
          :placeholder="t('nav.searchPlaceholder')"
          class="h-12.5 w-full border-b-2 border-[#D9D9D9] px-11 font-montserrat transition duration-400 outline-none placeholder:text-right"
        />
        <button
          type="button"
          :aria-label="t('aria.close')"
          class="absolute top-1/2 right-4 w-6 -translate-y-1/2 cursor-pointer"
          @click="searchForm.reset()"
        >
          <img v-if="searchForm.form" :src="del" alt="" loading="eager" />
        </button>
      </label>
    </div>
    <div class="mt-8 flex flex-col gap-5 xl:mt-0">
      <div class="hidden gap-x-5 gap-y-2 font-medium sm:grid sm:grid-cols-4 xl:mt-16">
        <button
          type="button"
          v-for="(isActive, categoryName) in category"
          :key="categoryName"
          :class="[categoryAndCollectionClass, isActive ? selectedCategoryAndCollectionClass : '']"
          @click="toggleFilter('ALL', categoryName)"
        >
          {{ t("common.all") }}
        </button>
        <button
          type="button"
          v-for="(isActive, categoryName) in categories"
          :key="categoryName"
          :class="[categoryAndCollectionClass, isActive ? selectedCategoryAndCollectionClass : '']"
          @click="toggleFilter('CATEGORY', categoryName)"
        >
          {{ t(filterLabelKey(categoryName)) }}
        </button>
      </div>
      <button type="button" class="flex items-center gap-5 min-[1440px]:hidden" @click="filter.toggleFilterAside()">
        <span class="font-bold">{{ t("nav.filter") }}</span>
        <img :src="right_arrow" alt="" class="w-5" loading="eager" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { filterLabelKey, filterProduct } from "@/shared/lib";
import { categoryAndCollectionClass, selectedCategoryAndCollectionClass } from "@/widgets/filter-product";
import { useFilterStore } from "@/widgets/filter-product";
import { useSearchProductStore } from "@/shared/model";

import del from "@/assets/icons/delete-close/clean_search.svg";
import search from "@/assets/icons/nav/search.webp";
import right_arrow from "@/assets/icons/arrows/arrow-right.svg";

const { t } = useI18n();
const filter = useFilterStore();
const searchForm = useSearchProductStore();
const { toggleFilter, categories, category } = filterProduct();
</script>
