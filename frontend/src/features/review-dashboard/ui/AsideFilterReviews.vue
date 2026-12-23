<template>
  <aside class="fixed inset-0 z-50">
    <div class="flex h-screen flex-col overflow-y-auto bg-white px-6 py-6 font-montserrat sm:w-76.25 md:w-82.5">
      <div class="flex items-center gap-5">
        <span class="cursor-pointer text-xl font-bold">{{ t("reviews.filter.reviewsFilter") }}</span>
        <button type="button" :aria-label="t('aria.close')" @click="store.closeFilterReviews()" class="ml-auto">
          <img :src="right_arrow" alt="" loading="lazy" class="arrow w-5" :class="{ rotated: store.reviewsFilter }" />
        </button>
      </div>
      <div v-if="store.reviewsFilter" class="mt-16 flex flex-col gap-12">
        <div v-for="(isActive, filter) in reviewsType" :key="filter" class="w-fit">
          <button
            type="button"
            :class="['cursor-pointer text-lg transition duration-400', isActive ? 'font-semibold' : 'text-[#6B6B6B]']"
            @click="toggleFilter(filter)"
          >
            {{ t(reviewLabelKey(filter)) }}
          </button>
          <div v-if="isActive" class="border-t-2"></div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { filterReviews, reviewLabelKey } from "@/features/review-dashboard";
import { useReviewDashboardStore } from "@/features/review-dashboard";

import right_arrow from "@/assets/icons/arrows/arrow-right.svg";

const { t } = useI18n();
const store = useReviewDashboardStore();
const { reviewsType, toggleFilter } = filterReviews();
</script>
