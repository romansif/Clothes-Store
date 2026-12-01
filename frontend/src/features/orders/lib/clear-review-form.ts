import { imageFiles, itemPreview } from "@/shared/lib";
import { reviewForm, reviewFormMessages } from "@/features/orders";

export const clearReviewForm = () => {
  reviewForm.value.rating = 0;
  reviewForm.value.comment = "";
  imageFiles.value = [];
  itemPreview.value = [];

  reviewFormMessages.value.rating = "";
  reviewFormMessages.value.comment = "";
};
