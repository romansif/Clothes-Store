import { computed } from "vue";

import { ratingHelper } from "@/entities/product-review";
import type { ImageItem } from "@/shared/model";

const { reviewAngel } = ratingHelper();

export const useReviewPhotos = (props: { currentIndex: number; reviewImages: ImageItem[] }) => {
  const images = computed(() => reviewAngel(props.reviewImages));

  const thumbnails = computed(() =>
    images.value.map((src, index) => ({ src, index })).filter(({ index }) => index !== props.currentIndex),
  );

  return {
    images,
    thumbnails,
  };
};
