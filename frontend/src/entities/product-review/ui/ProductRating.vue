<template>
  <div class="flex flex-col gap-10 font-montserrat md:gap-15 lg:flex-row lg:gap-20">
    <div class="flex flex-col">
      <div class="flex items-baseline gap-2.5">
        <span class="text-[95px] leading-none font-semibold md:text-[115px]">{{ averageRating(props.reviews) }}</span>
        <span class="text-3xl leading-none">/</span>
        <span class="text-3xl leading-none">5</span>
      </div>
      <div class="flex items-center">
        <img
          v-for="index in Math.ceil(averageRating(props.reviews))"
          :key="index"
          :src="starCountSrc(index, averageRating(props.reviews))"
          alt=""
          loading="lazy"
          class="w-12"
        />
      </div>
      <span class="mt-5 text-xl text-[#6B6B6B]">{{ t("reviews.count", props.reviews.length) }}</span>
    </div>
    <div class="flex flex-col gap-4 font-semibold">
      <div v-for="rating in REVERSE_RATINGS" :key="rating" class="flex gap-4.5 text-left sm:gap-9">
        <div class="flex gap-1.5 text-left">
          <span class="text-lg">{{ rating }}</span>
          <img :src="star" alt="" loading="lazy" class="w-6" />
        </div>
        <div class="h-5 w-full overflow-hidden rounded-sm bg-[#D9D9D9] lg:w-100">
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
