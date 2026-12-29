import { computed, toValue, watch, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { usePaginationStore, type Paged, type Product } from "@/shared/model";

export const getWeekProducts = async (type: string, filter: string) => {
  return await handler<Paged<Product>>(`/products/week/${type}/${filter}`, {
    method: "GET",
  });
};

export const useWeekProductData = (type: MaybeRefOrGetter<string>, filter: MaybeRefOrGetter<string>) => {
  const pagination = usePaginationStore();

  watch(
    () => [toValue(type), toValue(filter)],
    () => pagination.reset(),
    { flush: "sync" },
  );

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => [...queryKeys.weekProducts, type, filter]),
    queryFn: () => getWeekProducts(toValue(type), toValue(filter)),
  });

  return {
    weekProducts: computed(() => data.value?.items ?? []),
    totalWeekPages: computed(() => data.value?.totalPages ?? 1),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
