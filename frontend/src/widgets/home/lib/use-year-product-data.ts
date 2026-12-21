import { handler } from "@/shared/api";
import { computed, toValue, type MaybeRefOrGetter, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { type Paged, type Product, usePaginationStore } from "@/shared/model";

export const getYearProducts = async (type: string, filter: string) => {
  const pagination = usePaginationStore()

  return await handler<Paged<Product>>(`/products/year/${type}/${filter}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
    method: "GET",
  });
};

export const useYearProductData = (type: MaybeRefOrGetter<string>, filter: MaybeRefOrGetter<string>) => {
  const pagination = usePaginationStore()

  watch(
      () => [type, filter],
      () => pagination.reset(),
      { flush: "sync" },
  );

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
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
