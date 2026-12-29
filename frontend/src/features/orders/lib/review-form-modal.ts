import { ref } from "vue";
import { useQueryClient } from "@tanstack/vue-query";
import { defineStore } from "pinia";

import { useReviewFormStore } from "@/features/orders";
import { queryKeys } from "@/shared/api";
import { useReviewStore } from "@/shared/model";

export const useReviewFormModalStore = defineStore("reviewsFormModal", () => {
  const queryClient = useQueryClient();

  const store = useReviewFormStore();
  const review = useReviewStore();

  const reviewFormModal = ref(false);

  const openReviewModal = (id: string) => {
    store.reset();

    reviewFormModal.value = true;

    review.productId = id;
  };

  const closeReviewModal = async () => {
    store.reset();

    reviewFormModal.value = false;

    review.productId = "";

    await Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.reviews }),
      queryClient.invalidateQueries({ queryKey: queryKeys.filteredReviews }),
    ]);
  };

  return {
    reviewFormModal,
    openReviewModal,
    closeReviewModal,
  };
});
