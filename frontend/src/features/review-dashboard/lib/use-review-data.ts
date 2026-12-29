import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";
import { keepPreviousData, useQuery } from "@tanstack/vue-query";

import { useReviewDashboardStore } from "@/features/review-dashboard";
import { queryKeys, useGetReviews } from "@/shared/api";

const { getReviews, getFilteredReviews } = useGetReviews();

export const useReviewsData = () => {
  const {
    data: reviews,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: queryKeys.reviews,
    queryFn: () => getReviews(),
  });

  return {
    reviews: computed(() => reviews.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useFilteredReviewsData = (route: RouteLocationNormalizedLoaded) => {
  const store = useReviewDashboardStore();

  const {
    data: filteredReviews,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.filteredReviews, route.params.id, store.reviewFilter]),
    queryFn: () => getFilteredReviews(route.params.id, store.reviewFilter),
    enabled: computed(() => Boolean(route.params.id && store.reviewFilter)),
    placeholderData: keepPreviousData,
  });

  return {
    filteredReviews,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
