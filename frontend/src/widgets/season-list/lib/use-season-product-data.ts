import { handler } from "@/shared/api";
import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";
import type { Product } from "@/shared/model";

export const getSeasonal = async (filter: string) => {
  return await handler<Product[]>(`/products/collections/${filter}`, {
    method: "GET",
  });
};

export const useSeasonProductData = (season: MaybeRefOrGetter<string>) => {
  const {
    data: seasonCatalog,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["seasonCatalog", season]),
    queryFn: () => getSeasonal(toValue(season)),
    enabled: computed(() => Boolean(toValue(season))),
  });

  return {
    seasonCatalog: computed(() => seasonCatalog.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
