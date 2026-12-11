<template>
  <header class="font-montserrat flex flex-col lg:gap-30 xl:flex-row xl:max-[1440px]:gap-60">
    <div class="flex flex-col">
      <div class="flex flex-col">
        <div class="flex flex-col items-center gap-2 xl:items-start">
          <div class="flex gap-2 font-semibold">
            <router-link :to="{ name: 'home' }" class="text-[#A3A3A3]">
              {{ t("nav.home") }}
            </router-link>
            <span>/</span>
            <span>{{ t("nav.products") }}</span>
          </div>
          <h1 class="text-4xl font-extrabold">{{ t("nav.shopAll") }}</h1>
        </div>
      </div>
      <div class="relative mt-15 w-full xl:w-92.5">
        <img
            :src="search"
            alt=""
            class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
        />
        <input
            v-model="searchProductForm.search"
            type="text"
            :placeholder="t('nav.searchPlaceholder')"
            class="font-montserrat h-12.5 w-full border-b-2 border-[#D9D9D9] px-11 outline-none transition duration-400
           placeholder:text-right"
        />
        <img
            v-if="searchProductForm.search"
            :src="del"
            alt=""
            class="absolute top-1/2 right-4 w-6 -translate-y-1/2 cursor-pointer"
            @click="clearSearchProductForm"
        />
      </div>
    </div>
    <div class="mt-12 flex h-10 flex-col gap-5 sm:h-35 xl:mt-5 xl:h-53.75">
      <div class="hidden gap-x-5 gap-y-2 font-medium sm:grid sm:grid-cols-4 xl:mt-19">
        <button
          v-for="(isActive, categoryName) in category"
          :class="[categoryAndCollectionClass, isActive ? selectedCategoryAndCollectionClass : '']"
          @click="toggleFilter('ALL', categoryName)"
        >
          {{ t("common.all") }}
        </button>
        <button
          v-for="(isActive, categoryName) in categories"
          :class="[categoryAndCollectionClass, isActive ? selectedCategoryAndCollectionClass : '']"
          @click="toggleFilter('CATEGORY', categoryName)"
        >
          {{ t(filterLabelKey(categoryName)) }}
        </button>
      </div>
      <button class="flex items-center gap-5 min-[1440px]:hidden" @click="toggleFilterAside">
        <span class="font-bold">{{ t("nav.filter") }}</span>
        <img :src="right_arrow" alt="" class="w-5"/>
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { filterLabelKey, filterProduct } from "@/shared/lib";
import { categoryAndCollectionClass, selectedCategoryAndCollectionClass } from "@/widgets/filter-product";
import { clearSearchProductForm } from "@/shared/lib";
import { toggleFilterAside } from "@/widgets/filter-product";
import { searchProductForm } from "@/shared/model";

import del from "@/assets/icons/delete-close/clean_search.svg";
import search from "@/assets/icons/nav/search.webp";
import right_arrow from "@/assets/icons/arrows/arrow-right.svg";

const { t } = useI18n();
const { toggleFilter, categories, category } = filterProduct();
</script>
