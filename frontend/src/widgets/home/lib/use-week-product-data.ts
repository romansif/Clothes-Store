import { handler } from "@/shared/api";
import { type Paged, type Product, usePaginationStore } from "@/shared/model";
import { computed, toValue, type MaybeRefOrGetter, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";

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
    queryKey: computed(() => ["weekProducts", type, filter]),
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
