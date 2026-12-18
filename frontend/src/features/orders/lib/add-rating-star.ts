import { useReviewFormStore } from "@/features/orders";
import { useReviewStore } from "@/shared/model";

export const addRating = (rating: number) => {
  const store = useReviewFormStore();
  const review = useReviewStore();

  const half = rating - 0.5;
  const current = store.form.rating;

  if (current < half || current > rating) {
    store.form.rating = half;
    review.ratingDirection = "up";
    return;
  }

  if (review.ratingDirection === "up") {
    if (current === half) {
      store.form.rating = rating;
      review.ratingDirection = "down";
    } else {
      store.form.rating = half;
    }
    return;
  }

  if (current === rating) {
    store.form.rating = half;
  } else {
    store.form.rating = rating - 1;
    review.ratingDirection = "up";
  }
};
