import { computed, toValue, watch, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { usePaginationStore, type Paged, type Product } from "@/shared/model";

export const getYearProducts = async (type: string, filter: string) => {
  const pagination = usePaginationStore();

  return await handler<Paged<Product>>(`/products/year/${type}/${filter}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
    method: "GET",
  });
};

export const useYearProductData = (type: MaybeRefOrGetter<string>, filter: MaybeRefOrGetter<string>) => {
  const pagination = usePaginationStore();

  watch(
    () => [toValue(type), toValue(filter)],
    () => pagination.reset(),
    { flush: "sync" },
  );

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => ["yearProducts", type, filter, pagination.page]),
    queryFn: () => getYearProducts(toValue(type), toValue(filter)),
  });

  return {
    yearProducts: computed(() => data.value?.items ?? []),
    totalYearPages: computed(() => data.value?.totalPages ?? 1),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
