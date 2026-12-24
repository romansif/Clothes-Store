<script setup lang="ts">
import { useI18n } from "vue-i18n";

import { useSizesStore } from "@/shared/model";
import { filterLabelKey, filterProduct, STOCK, PRICE_FILTERS, GENDERS, COLORS } from "@/shared/lib";
import { useProductsData } from "@/shared/lib";
import { filterSizeClass, filterClass, selectedFilterAndSizeClass } from "@/widgets/filter-product";
import { useFilterStore } from "@/widgets/filter-product";

import square from "@/assets/icons/squares/square.webp";
import checked from "@/assets/icons/squares/check-square.webp";
import arrow_down from "@/assets/icons/arrows/arrow-down.svg";

const { t } = useI18n();
const store = useSizesStore();
const filter = useFilterStore();

const { products } = useProductsData();

const { priceLabel, toggleFilter, getStackCount, toggleSize, isActive } = filterProduct();
</script>

<template>
  <aside class="hidden flex-col font-montserrat min-[1440px]:flex">
    <span class="text-xl font-bold">
      {{ t("filters.title") }}
    </span>
    <div class="mt-6 flex flex-col">
      <span class="font-medium">
        {{ t("filters.size") }}
      </span>
      <div class="mt-2 flex items-center gap-2">
        <button
          v-for="size in store.SIZES"
          :key="size.name"
          type="button"
          :aria-label="`${t('aria.size')} ${size.name}`"
          :class="[filterSizeClass(size.class), isActive('SIZE', size.name) ? selectedFilterAndSizeClass : '']"
          @click="toggleSize(size.name)"
        >
          <img :src="size.url" alt="" loading="lazy" />
        </button>
      </div>
    </div>
    <div class="my-3 border-b border-gray-400"></div>
    <div class="flex flex-col gap-2 filter">
      <button type="button" class="flex cursor-pointer items-center font-medium" @click="filter.toggleAvailabilityFilter()">
        <span class="font-bold">
          {{ t("filters.availability") }}
        </span>
        <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showAvailability }" />
      </button>
      <div class="filter-body" :class="{ open: filter.showAvailability }">
        <div class="filter-inner">
          <div class="flex flex-col gap-2">
            <div v-for="stackName in STOCK" :key="stackName" class="flex gap-3">
              <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('STATUS', stackName)">
                <img
                  :src="isActive('STATUS', stackName) ? checked : square"
                  alt=""
                  loading="lazy"
                  :class="[filterClass, isActive('STATUS', stackName) ? selectedFilterAndSizeClass : '']"
                />
              </button>
              <div class="flex gap-1">
                <span>{{ t(filterLabelKey(stackName)) }}</span>

                <span>
                  (
                  <span class="font-montserrat font-medium text-blue-700">
                    {{ getStackCount(products, stackName) }}
                  </span>
                  )
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="my-3 border-b border-gray-400"></div>
    <div class="flex flex-col gap-2 filter">
      <button type="button" class="flex items-center font-medium" @click="filter.toggleGenderFilter()">
        <span class="font-bold">
          {{ t("filters.gender") }}
        </span>
        <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showGender }" />
      </button>
      <div class="filter-body" :class="{ open: filter.showGender }">
        <div class="filter-inner">
          <div class="grid grid-cols-2 gap-x-6 gap-y-2">
            <div v-for="genderName in GENDERS" :key="genderName" class="flex gap-3">
              <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('GENDER', genderName)">
                <img
                  :src="isActive('GENDER', genderName) ? checked : square"
                  alt=""
                  loading="lazy"
                  :class="[filterClass, isActive('GENDER', genderName) ? selectedFilterAndSizeClass : '']"
                />
              </button>

              <div class="flex gap-1">
                <span>{{ t(filterLabelKey(genderName)) }}</span>

                <span>
                  (
                  <span class="font-montserrat font-medium text-blue-700">
                    {{ products.filter((p) => p.gender === genderName).length }}
                  </span>
                  )
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="my-3 border-b border-gray-400"></div>
    <div class="flex flex-col gap-2 filter">
      <button type="button" class="flex items-center font-medium" @click="filter.toggleColorFilter()">
        <span class="font-bold">
          {{ t("filters.color") }}
        </span>
        <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showColor }" />
      </button>
      <div class="filter-body" :class="{ open: filter.showColor }">
        <div class="filter-inner">
          <div class="grid grid-cols-2 gap-x-6 gap-y-2">
            <div v-for="colorName in COLORS" :key="colorName" class="flex gap-3">
              <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('COLOR', colorName)">
                <img
                  :src="isActive('COLOR', colorName) ? checked : square"
                  alt=""
                  loading="lazy"
                  :class="[filterClass, isActive('COLOR', colorName) ? selectedFilterAndSizeClass : '']"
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
    <div class="my-3 border-b border-gray-400"></div>
    <div class="flex flex-col gap-2 filter">
      <button type="button" class="flex items-center font-medium" @click="filter.togglePriceFilter()">
        <span class="font-bold">
          {{ t("filters.price") }}
        </span>
        <img :src="arrow_down" alt="" loading="lazy" class="arrow ml-auto w-5" :class="{ rotated: filter.showPrice }" />
      </button>
      <div class="filter-body" :class="{ open: filter.showPrice }">
        <div class="filter-inner font-montserrat">
          <div class="flex flex-col gap-2">
            <div v-for="priceName in PRICE_FILTERS" :key="priceName" class="flex gap-3">
              <button type="button" :aria-label="t('aria.openFilters')" @click="toggleFilter('PRICE', priceName)">
                <img
                  :src="isActive('PRICE', priceName) ? checked : square"
                  alt=""
                  loading="lazy"
                  :class="[filterClass, isActive('PRICE', priceName) ? selectedFilterAndSizeClass : '']"
                />
              </button>

              <div class="flex gap-1">
                <span>{{ priceLabel(priceName) }}</span>
                <span>
                  (
                  <span class="font-montserrat font-medium text-blue-700">
                    {{ getStackCount(products, priceName) }}
                  </span>
                  )
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="my-3 border-b border-gray-400"></div>
  </aside>
</template>
