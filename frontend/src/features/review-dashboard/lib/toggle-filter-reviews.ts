import { ref } from "vue";

export const reviewsFilter = ref<boolean>(false);

export const openFilterReviews = () => {
  reviewsFilter.value = true;
};

export const closeFilterReviews = () => {
  reviewsFilter.value = false;
};
