import { useMutation } from "@tanstack/vue-query";

import { reviewFormSchema, useReviewFormModalStore, useReviewFormStore } from "@/features/orders";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useProductStore, useReviewStore } from "@/shared/model";
import type { User } from "@/shared/model";
import { useBaseModals } from "@/shared/ui/notification";

export const useCreateReview = () => {
  const { openNotify } = useBaseModals();
  const product = useProductStore();
  const review = useReviewStore();
  const store = useReviewFormStore();
  const actions = useReviewFormModalStore();

  const {
    mutate: createReview,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["createReview"],
    mutationFn: async (user: User | undefined) => {
      if (!user) {
        throw new Error("Вы должны быть зарегистрированы что бы написать отзыв");
      }

      const result = reviewFormSchema.safeParse(store.form);

      if (!result.success) {
        applyZodErrors(result.error, store.errors);

        throw new Error("Ошибка валидации отзыва");
      }

      const formData = new FormData();

      formData.append(
        "review",
        JSON.stringify({
          productId: review.productId,
          user: {
            name: user.name,
            surName: user.surName,
            avatar: user.avatarUrl,
          },
          rating: result.data.rating,
          comment: result.data.comment,
        }),
      );

      product.imageFiles.forEach((file) => {
        if (file) {
          formData.append("images", file);
        }
      });

      return await handler("/reviews", {
        method: "POST",
        body: formData,
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "add-review", state: "success" });

      await actions.closeReviewModal();
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "add-review", state: "error" });
    },
  });

  return {
    createReview,
    isPending,
    isError,
  };
};
