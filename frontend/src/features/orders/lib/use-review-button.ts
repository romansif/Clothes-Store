import { useQuery } from "@tanstack/vue-query";
import { handler, queryKeys } from "@/shared/api";
import { computed, toValue, type MaybeRefOrGetter } from "vue";

export const useReviewButton = (productId: MaybeRefOrGetter<string | null | undefined>) => {
  const { data } = useQuery({
    queryKey: queryKeys.myReviews,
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
