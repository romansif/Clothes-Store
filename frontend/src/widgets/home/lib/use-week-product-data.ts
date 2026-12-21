import { handler } from "@/shared/api";
import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";;
import type { Product } from "@/shared/model";

export const getWeekProducts = async (type: string, filter: string) => {
  return await handler<Product[]>(`/products/week/${type}/${filter}`, {
    method: "GET",
  });
};


export const useWeekProductData = (type: MaybeRefOrGetter<string>, filter: MaybeRefOrGetter<string>) => {
  const {
    data: weekProducts,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["weekProducts", type, filter]),
    queryFn: () => getWeekProducts(toValue(type), toValue(filter)),
  });

  return {
    weekProducts: computed(() => weekProducts.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
