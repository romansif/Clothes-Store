import { ref } from "vue";
import { defineStore } from "pinia";

import type { ReviewForm, ReviewFormMessage } from "@/features/orders";
import { useProductStore } from "@/shared/model";

const emptyForm = (): ReviewForm => ({
  rating: 0,
  comment: "",
});

const emptyErrors = (): ReviewFormMessage => ({
  rating: "",
  comment: "",
});

export const useReviewFormStore = defineStore("reviewForm", () => {
  const store = useProductStore();

  const form = ref<ReviewForm>(emptyForm());
  const errors = ref<ReviewFormMessage>(emptyErrors());

  const reset = () => {
    form.value = emptyForm();
    errors.value = emptyErrors();
    store.imageFiles = [];
    store.itemPreview = [];
  };

  const resetErrors = () => {
    errors.value = emptyErrors();
  };

  return {
    form,
    errors,
    reset,
    resetErrors,
  };
});
