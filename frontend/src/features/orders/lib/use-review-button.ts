import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";

export const useReviewButton = (productId: MaybeRefOrGetter<string | null | undefined>) => {
  const { data } = useQuery({
    queryKey: ["reviews", "mine"],
    queryFn: () => {
      return handler<{ productIds: string[] }>("/reviews/mine", {
        method: "GET",
      });
    },
  });

  const hasReviewed = computed(() => data.value?.productIds.includes(toValue(productId) ?? "") ?? false);

  return {
    hasReviewed,
  };
};
