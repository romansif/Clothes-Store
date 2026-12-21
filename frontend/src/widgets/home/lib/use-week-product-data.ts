import { handler } from "@/shared/api";
import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { type Paged, type Product } from "@/shared/model";

export const getWeekProducts = async (type: string, filter: string) => {
  return await handler<Paged<Product>>(`/products/week/${type}/${filter}`, {
    method: "GET",
  });
};

export const useWeekProductData = (type: MaybeRefOrGetter<string>, filter: MaybeRefOrGetter<string>) => {
  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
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
