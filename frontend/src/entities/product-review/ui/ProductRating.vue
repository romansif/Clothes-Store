<template>
  <div class="font-dm-sans flex flex-col gap-8 md:flex-row md:gap-15">
    <div class="flex flex-col">
      <div class="flex items-baseline gap-2.5">
        <span class="text-[80px] leading-none sm:text-[115px] font-semibold">{{ averageRating(props.reviews) }}</span>
        <span class="text-3xl leading-none">/</span>
        <span class="text-3xl leading-none">5</span>
      </div>
      <div class="flex items-center">
        <img
          v-for="index in Math.ceil(averageRating(props.reviews))"
          :key="index"
          :src="starCountSrc(index, averageRating(props.reviews))"
          alt=""
          class="w-12"
        />
      </div>
      <span class="mt-5 text-xl text-[#A3A3A3]">{{ t("reviews.count", props.reviews.length) }}</span>
    </div>
    <div class="flex w-full flex-col gap-4 font-semibold md:w-auto">
      <div v-for="rating in REVERSE_RATINGS" class="flex items-center gap-4 text-left sm:gap-9">
        <div class="flex gap-1.5 text-left">
          <span class="text-lg">{{ rating }}</span>
          <img :src="star" alt="" class="w-6" />
        </div>
        <div class="h-5 min-w-0 flex-1 overflow-hidden rounded-sm bg-[#D9D9D9] md:w-100 md:flex-none">
          <div class="h-full bg-black" :style="{ width: `${percentage(props.reviews, rating)}%` }"></div>
        </div>
        <span class="text-xl">{{ ratingCount(props.reviews, rating) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { ratingHelper, REVERSE_RATINGS } from "@/entities/product-review";
import type { Review } from "@/shared/model";

import star from "@/assets/icons/review/full-star.webp";

const props = defineProps<{
  reviews: Review[];
}>();

const { t } = useI18n();
const { averageRating, percentage, ratingCount, starCountSrc } = ratingHelper();
</script>
