import { computed, toValue, watch, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { usePaginationStore, type Paged, type Product } from "@/shared/model";

export const getSeasonal = async (filter: string) => {
  const pagination = usePaginationStore();

  return await handler<Paged<Product>>(`/products/collections/${filter}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
    method: "GET",
  });
};

export const useSeasonProductData = (season: MaybeRefOrGetter<string>) => {
  const pagination = usePaginationStore();

  watch(
    () => [season],
    () => pagination.reset(),
    { flush: "sync" },
  );

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => [...queryKeys.seasonCatalog, season, pagination.page]),
    queryFn: () => getSeasonal(toValue(season)),
    enabled: computed(() => Boolean(toValue(season))),
  });

  return {
    seasonCatalog: computed(() => data.value?.items ?? []),
    totalPages: computed(() => data.value?.totalPages ?? 1),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
