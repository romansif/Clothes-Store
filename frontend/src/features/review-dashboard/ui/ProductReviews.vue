<template>
  <Transition name="view" mode="out-in">
    <div>
      <div v-if="isLoading" class="font-montserrat mb-5 flex flex-col gap-10 md:gap-20">
        <div class="flex flex-col gap-10 md:gap-15">
          <SkeletonProductRating />
        </div>
        <ReviewSkeleton />
      </div>
      <ErrorState v-else-if="isError" variant="reviews" :loading="isFetching" @reload="refetch()" />
      <div v-else-if="filteredReviews" class="font-montserrat p-4 mb-5 flex flex-col gap-10 md:gap-20">
        <div v-if="filteredReviews.length" class="flex flex-col gap-10 md:gap-15">
          <div class="flex flex-col gap-2">
            <h1 class="text-5xl font-bold">{{ t("reviews.title") }}</h1>
            <h2 class="text-xl text-[#A3A3A3]">
              {{ t("reviews.basedOn") }}
              <span class="font-montserrat">{{ filteredReviews.length }}</span>
              {{ t("reviews.title") }}
            </h2>
          </div>
          <ProductRating :reviews="filteredReviews" />
        </div>
        <div v-if="filteredReviews.length" class="flex w-full flex-col gap-5">
          <ReviewsFilter />
          <ReviewList :reviews="filteredReviews" />
        </div>
      </div>
      <EmptyState v-else variant="reviews" :loading="isFetching" @reload="refetch()" />
      <Transition name="modal">
        <ReviewPhotos
          v-if="store.reviewModal"
          :current-index="store.currentIndex"
          :review-images="store.reviewImages"
          @toggle-review="store.toggleReviewPhotos"
          @change-photo="store.changeReviewPhoto"
        />
      </Transition>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useFilteredReviewsData } from "@/features/review-dashboard";
import { useReviewDashboardStore } from "@/features/review-dashboard";
import { ProductRating, ReviewPhotos, ReviewSkeleton, SkeletonProductRating } from "@/entities/product-review";
import { ReviewList, ReviewsFilter } from "@/features/review-dashboard";
import { EmptyState, ErrorState } from "@/shared/ui/state";

const route = useRoute();

const { t } = useI18n();
const store = useReviewDashboardStore();
const { filteredReviews, isLoading, isFetching, isError, refetch } = useFilteredReviewsData(route);
</script>
