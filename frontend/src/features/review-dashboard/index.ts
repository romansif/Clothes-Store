export { default as ProductReviews } from "./ui/ProductReviews.vue";
export { default as ReviewList } from "./ui/ReviewList.vue";
export { default as ReviewsFilter } from "./ui/ReviewsFilter.vue";
export { default as AsideFilterReviews } from "./ui/AsideFilterReviews.vue";

export { useReviewDashboardStore } from "./model/review.store";
export {
  REVIEW_FILTER_BLOCK,
  SELECTED_FILTER_NAME_CLASS,
  REVIEW_FILTER_NAME_CLASS,
} from "./model/review-filter.variants";

export { useFilteredReviewsData, useReviewsData } from "./lib/use-review-data";
export { reviewLabelKey, filterReviews } from "./lib/filter-reviews";
