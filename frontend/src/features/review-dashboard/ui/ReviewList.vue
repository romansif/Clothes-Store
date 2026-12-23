<script setup lang="ts">
import { computed, watch } from "vue";
import { userAvatar } from "@/shared/lib";
import { useReviewStore } from "@/shared/model";
import { useReviewDashboardStore } from "@/features/review-dashboard";
import { ReviewItem } from "@/entities/product-review";
import type { Review } from "@/shared/model";

const props = defineProps<{
  reviews: Review[];
}>();

const store = useReviewStore();
const dashboard = useReviewDashboardStore();
const { avatar } = userAvatar();

const visibleReviews = computed(() => (props.reviews ?? []).slice(0, store.visibleReviewsCount));

watch(dashboard, () => {
  store.visibleReviewsCount = 4;
});
</script>

<template>
  <TransitionGroup
    name="list"
    tag="ul"
    v-if="props.reviews"
    @scroll="dashboard.loadFiveReviews()"
    class="no-scrollbar flex max-h-200 min-h-80 flex-col overflow-y-auto scroll-smooth"
  >
    <ReviewItem
      v-for="review in visibleReviews"
      :key="review.id"
      :review="review"
      :user-avatar="avatar"
      @toggle-review="dashboard.toggleReviewPhotos"
    />
  </TransitionGroup>
</template>
