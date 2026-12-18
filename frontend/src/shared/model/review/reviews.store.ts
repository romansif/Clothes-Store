import { ref } from "vue";
import { defineStore } from "pinia";

const RATINGS = [1, 2, 3, 4, 5];

export const useReviewStore = defineStore("reviewStore", () => {
  const productId = ref("");

  const ratingDirection = ref<"up" | "down">("up");

  const visibleReviewsCount = ref(4);

  return {
    RATINGS,
    ratingDirection,
    productId,
    visibleReviewsCount,
  };
});
