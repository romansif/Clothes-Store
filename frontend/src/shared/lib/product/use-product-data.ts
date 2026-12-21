import {computed, toValue, type MaybeRefOrGetter, watch} from "vue";
import { keepPreviousData, useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import {type Paged, useActiveFilterStore, usePaginationStore, useSearchProductStore} from "@/shared/model";
import type { Product } from "@/shared/model";

export const getProducts = () => {
  const pagination = usePaginationStore()

  const getAllProducts = async () => {
    return await handler<Paged<Product>>(`/products?page=${pagination.page}&limit=${pagination.LIMIT}`, {
      method: "GET",
    });
  };

  const getFilteredProducts = async (type: string, filter: string) => {
    return await handler<Paged<Product>>(`/filtered/${type}/${filter}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
      method: "GET",
    });
  };

  const getSearchedProducts = async (search: string) => {
    return await handler<Paged<Product>>(`/searched?search=${encodeURIComponent(search)}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
      method: "GET",
    });
  };

  return {
    getAllProducts,
    getFilteredProducts,
    getSearchedProducts
  }
}


export const useProductsData = () => {
  const pagination = usePaginationStore()

  const { getAllProducts } = getProducts()

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", pagination.page],
    queryFn: () => getAllProducts(),
    placeholderData: keepPreviousData,
  });

  return {
    products: computed(() => data.value?.items ?? []),
    totalPages: computed(() => data.value?.totalPages ?? 1),
    loadedPage: computed(() => data.value?.page),
    isLoading,
    isError,
  };
};

export const useFilteredProductData = (
  type: MaybeRefOrGetter<string>,
  filter: MaybeRefOrGetter<string>,
  search: MaybeRefOrGetter<string> = "",
) => {
  const pagination = usePaginationStore()

  const { getFilteredProducts, getSearchedProducts } = getProducts()

  const term = computed(() => toValue(search).trim());

  watch(
      () => [toValue(type), toValue(filter), term.value],
      () => pagination.reset(),
      { flush: "sync" },
  );

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => ["filteredProducts", toValue(type), toValue(filter), term.value, pagination.page]),
    queryFn: () => (term.value ? getSearchedProducts(term.value) : getFilteredProducts(toValue(type), toValue(filter))),
    enabled: computed(() => Boolean(term.value) || (Boolean(toValue(type)) && toValue(type) !== "COLLECTION")),
    placeholderData: keepPreviousData,
  });

  return {
    filteredProducts: computed(() => data.value?.items ?? []),
    totalPages: computed(() => data.value?.totalPages ?? 1),
    loadedPage: computed(() => data.value?.page),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useProductListData = () => {
  const store = useSearchProductStore();

  const activeFilter = useActiveFilterStore();

  return useFilteredProductData(
    () => activeFilter.activeFilter.type,
    () => activeFilter.activeFilter.value,
    () => store.activeSearch,
  );
};
