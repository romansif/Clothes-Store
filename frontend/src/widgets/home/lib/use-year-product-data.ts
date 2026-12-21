import { handler } from "@/shared/api";
import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useQuery } from "@tanstack/vue-query";
import type { Product } from "@/shared/model";

export const getYearProducts = async (type: string, filter: string) => {
  return await handler<Product[]>(`/products/year/${type}/${filter}`, {
    method: "GET",
  });
};

export const useYearProductData = (type: MaybeRefOrGetter<string>, filter: MaybeRefOrGetter<string>) => {
  const {
    data: yearProducts,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["yearProducts", type, filter]),
    queryFn: () => getYearProducts(toValue(type), toValue(filter)),
  });

  return {
    yearProducts: computed(() => yearProducts.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
