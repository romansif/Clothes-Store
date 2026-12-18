import empty_star from "@/assets/icons/review/empty-star.webp";
import star from "@/assets/icons/review/full-star.webp";
import half_star from "@/assets/icons/review/half-star.webp";

import { useReviewFormStore } from "@/features/orders";


export const ratingSrc = (rating: number) => {
  const store = useReviewFormStore()

  return rating <= store.form.rating ? star : store.form.rating === rating - 0.5 ? half_star : empty_star;
};
