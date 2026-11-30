import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { keepPreviousData, useQuery } from "@tanstack/vue-query";
import { searchProductForm } from "@/shared/model";
import { refDebounced } from "@vueuse/core";
import { activeFilter } from "@/shared/model";
import { handler } from "@/shared/api";
import type { Product } from "@/shared/model"

export const search = computed(() => searchProductForm.value.search);
export const debouncedSearch = refDebounced(search, 700);

export const activeSearch = computed(() => (search.value.trim() ? debouncedSearch.value.trim() : ""));

const getAllProducts = async () => {
  return await handler<Product[]>(`/products`, {
    method: "GET",
  });
};

const getFilteredProducts = async (type: string, filter: string) => {
  return await handler<Product[]>(`/filtered/${type}/${filter}`, {
    method: "GET",
  });
};
export const getSearchedProducts = async (search: string) => {
  return await handler<Product[]>(`/searched?search=${encodeURIComponent(search)}`, {
    method: "GET",
  });
};

export const useProductsData = () => {
  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: () => getAllProducts(),
  });

  return {
    products: computed(() => products.value ?? []),
    isLoading,
    isError,
  };
};

export const useFilteredProductData = (
  type: MaybeRefOrGetter<string>,
  filter: MaybeRefOrGetter<string>,
  search: MaybeRefOrGetter<string> = "",
) => {
  const term = computed(() => toValue(search).trim());

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => ["filteredProducts", toValue(type), toValue(filter), term.value]),
    queryFn: () => (term.value ? getSearchedProducts(term.value) : getFilteredProducts(toValue(type), toValue(filter))),
    enabled: computed(() => Boolean(term.value) || (Boolean(toValue(type)) && toValue(type) !== "COLLECTION")),
    placeholderData: keepPreviousData,
  });

  return {
    filteredProducts: computed(() => data.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useProductListData = () => {
  return useFilteredProductData(
    () => activeFilter.value.type,
    () => activeFilter.value.value,
    activeSearch,
  );
};
