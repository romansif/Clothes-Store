<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useReviewDashboardStore } from "@/features/review-dashboard";
import {
  filterReviews,
  reviewLabelKey,
  REVIEW_FILTER_BLOCK,
  REVIEW_FILTER_NAME_CLASS,
  SELECTED_FILTER_NAME_CLASS,
} from "@/features/review-dashboard";

import right_arrow from "@/assets/icons/arrows/arrow-right.svg";

const { t } = useI18n();
const dashboard = useReviewDashboardStore();
const { reviewsType, toggleFilter } = filterReviews();
</script>

<template>
  <div class="hidden gap-30 font-montserrat xl:flex">
    <div v-for="(isActive, filter) in reviewsType" :key="filter" :class="[REVIEW_FILTER_BLOCK, isActive ? 'font-semibold' : '']">
      <button type="button" :class="[REVIEW_FILTER_NAME_CLASS, isActive ? SELECTED_FILTER_NAME_CLASS : '']" @click="toggleFilter(filter)">
        {{ t(reviewLabelKey(filter)) }}
      </button>
      <div v-if="isActive" class="scale-x-100 border-t-2 transition duration-400"></div>
    </div>
  </div>
  <div class="flex items-center gap-5 xl:hidden">
    <span class="font-bold">{{ t("reviews.filter.reviewsFilter") }}</span>
    <button type="button" :aria-label="t('aria.openFilters')" @click="dashboard.openFilterReviews()" class="w-5">
      <img :src="right_arrow" alt="" loading="lazy" />
    </button>
  </div>
</template>
