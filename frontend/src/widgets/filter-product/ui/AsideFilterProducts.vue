<template>
  <aside class="fixed inset-0 z-50">
    <div class="flex h-screen flex-col overflow-y-auto bg-white px-6 py-6 font-montserrat sm:w-76.25 md:w-82.5">
      <button type="button" class="flex items-center gap-5" @click="filter.toggleFilterAside()">
        <span class="cursor-pointer text-xl font-bold">{{ t("filters.title") }}</span>
        <img :src="right_arrow" alt="" loading="lazy" class="arrow w-5" :class="{ rotated: filter.filterAside }" />
      </button>
      <div class="mt-6 flex flex-col sm:mt-7.5">
        <span class="font-medium">{{ t("filters.size") }}</span>
        <div class="mt-3.5 flex gap-1.5 sm:gap-1 md:gap-2">
          <button
            type="button"
            v-for="size in store.SIZES"
            :key="size.name"
            :aria-label="t('aria.size')"
            :class="[filterSizeClass(size.class), size.isActive ? selectedFilterAndSizeClass : '']"
            @click="toggleSize('SIZE', `${size.name}`)"
          >
            <img :src="size.url" alt="" loading="lazy" />
          </button>
        </div>
      </div>
      <div class="my-3.5 border-b border-gray-400 sm:mt-5"></div>
      <div class="flex flex-col gap-2">
        <button
          type="button"
          :aria-label="t('aria.openFilters')"
          class="flex items-center font-medium"
          @click="filter.toggleAvailabilityFilter()"
        >
          <span class="font-bold">{{ t("filters.availability") }}</span>
          <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showAvailability }" />
        </button>
        <div class="filter-body" :class="{ open: filter.showAvailability }">
          <div class="filter-inner">
            <div class="flex flex-col gap-2">
              <div v-for="(isActive, stackName) in stackProducts" :key="stackName" class="flex gap-3">
                <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('STATUS', stackName)">
                  <img
                    alt=""
                    :src="isActive ? checked : square"
                    loading="lazy"
                    :class="[filterClass, isActive ? selectedFilterAndSizeClass : '']"
                  />
                </button>
                <div class="flex gap-1">
                  <span>{{ t(filterLabelKey(stackName)) }}</span>
                  <span>
                    (<span class="font-montserrat font-medium text-blue-700">
                      {{ products.filter((p) => p.variants.every((v) => v.count !== 0)).length }} </span
                    >)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="my-3.5 border-b border-gray-400"></div>
      <div class="flex flex-col gap-2">
        <button type="button" class="flex items-center font-medium" @click="filter.toggleGenderFilter()">
          <span class="font-bold">{{ t("filters.gender") }}</span>
          <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showGender }" />
        </button>
        <div class="filter-body" :class="{ open: filter.showGender }">
          <div class="filter-inner">
            <div class="flex flex-col gap-2">
              <div v-for="(isActive, genderName) in genders" :key="genderName" class="flex gap-3">
                <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('GENDER', genderName)">
                  <img
                    alt=""
                    :src="isActive ? checked : square"
                    loading="lazy"
                    :class="[filterClass, isActive ? selectedFilterAndSizeClass : '']"
                  />
                </button>
                <div class="flex gap-1">
                  <span>{{ t(filterLabelKey(genderName)) }}</span>
                  <span>
                    (<span class="font-montserrat font-medium text-blue-700">
                      {{ products.filter((p) => p.gender === genderName).length }} </span
                    >)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="my-3.5 border-b border-gray-400"></div>
      <div class="flex flex-col gap-2">
        <button type="button" class="flex items-center font-medium" @click="filter.toggleColorFilter()">
          <span class="font-bold">{{ t("filters.color") }}</span>
          <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showColor }" />
        </button>
        <div class="filter-body" :class="{ open: filter.showColor }">
          <div class="filter-inner">
            <div class="grid grid-cols-2 gap-x-6 gap-y-2">
              <div v-for="(isActive, colorName) in colors" :key="colorName" class="flex gap-3">
                <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('COLOR', colorName)">
                  <img
                    alt=""
                    :src="isActive ? checked : square"
                    loading="lazy"
                    :class="[filterClass, isActive ? selectedFilterAndSizeClass : '']"
                  />
                </button>
                <div class="flex gap-1">
                  <span>{{ t(filterLabelKey(colorName)) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="my-3.5 border-b border-gray-400"></div>
      <div class="flex flex-col gap-2 sm:hidden">
        <button type="button" class="flex items-center font-medium" @click="filter.toggleCategoryFilter()">
          <span class="font-bold">{{ t("filters.category") }}</span>
          <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showCategory }" />
        </button>
        <div class="filter-body" :class="{ open: filter.showCategory }">
          <div class="filter-inner">
            <div v-if="route.name !== 'home'" class="grid grid-cols-2 gap-x-6 gap-y-2 font-medium">
              <button
                type="button"
                v-for="(isActive, categoryName) in category"
                :key="categoryName"
                :class="[sidebarCategoryClass, isActive ? selectedCategoryAndCollectionClass : '']"
                @click="toggleFilter('ALL', categoryName)"
              >
                {{ t("common.all") }}
              </button>
              <button
                type="button"
                v-for="(isActive, categoryName) in categories"
                :key="categoryName"
                :class="[sidebarCategoryClass, isActive ? selectedCategoryAndCollectionClass : '']"
                @click="toggleFilter('CATEGORY', categoryName)"
              >
                {{ t(filterLabelKey(categoryName)) }}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="my-3.5 border-b border-gray-400 sm:hidden"></div>
      <div class="flex flex-col gap-2 filter">
        <button type="button" class="flex items-center font-medium" @click="filter.togglePriceFilter()">
          <span class="font-bold">{{ t("filters.price") }}</span>
          <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showPrice }" />
        </button>
        <div class="filter-body" :class="{ open: filter.showPrice }">
          <div class="filter-inner font-montserrat">
            <div class="flex flex-col gap-2">
              <div v-for="(isActive, priceName) in prices" :key="priceName" class="flex gap-3">
                <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('PRICE', priceName)">
                  <img
                    :src="isActive ? checked : square"
                    alt=""
                    loading="lazy"
                    :class="[filterClass, isActive ? selectedFilterAndSizeClass : '']"
                  />
                </button>
                <div class="flex gap-1">
                  <span>{{ priceLabel(priceName) }}</span>
                  <span>
                    (<span class="font-montserrat font-medium text-blue-700"> {{ getStackCount(products, priceName) }} </span>)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="my-3.5 border-b border-gray-400"></div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { filterLabelKey, filterProduct } from "@/shared/lib";
import { useProductsData } from "@/shared/lib";
import { useFilterStore } from "@/widgets/filter-product";
import {
  sidebarCategoryClass,
  selectedCategoryAndCollectionClass,
  filterSizeClass,
  selectedFilterAndSizeClass,
  filterClass,
} from "@/widgets/filter-product";
import { useSizesStore } from "@/shared/model";

import square from "@/assets/icons/squares/square.webp";
import right_arrow from "@/assets/icons/arrows/arrow-right.svg";
import checked from "@/assets/icons/squares/check-square.webp";
import arrow_down from "@/assets/icons/arrows/arrow-down.svg";

const route = useRoute();

const { t } = useI18n();
const store = useSizesStore();
const filter = useFilterStore();
const { products } = useProductsData();
const { priceLabel, toggleFilter, getStackCount, toggleSize, categories, category, stackProducts, genders, colors, prices } =
  filterProduct();
</script>
