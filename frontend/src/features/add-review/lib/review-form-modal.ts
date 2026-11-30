import { ref } from "vue";

import { queryClient } from "@/shared/api";
import { reviewsStore } from "@/shared/model";
import { clearReviewForm } from "@/features/add-review";

const { productId } = reviewsStore();

export const reviewFormModal = ref<boolean>(false);

export const openReviewModal = (id: string) => {
  clearReviewForm();

  reviewFormModal.value = true;

  productId.value = id;
};

export const closeReviewModal = async () => {
  clearReviewForm();

  reviewFormModal.value = false;

  productId.value = "";

  await Promise.all([
    queryClient.invalidateQueries({ queryKey: ["reviews"] }),
    queryClient.invalidateQueries({ queryKey: ["filteredReviews"] }),
  ]);
};
