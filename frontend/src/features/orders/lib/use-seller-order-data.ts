import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import type { SellerOrderProps } from "@/entities/order";
import { handler, queryKeys } from "@/shared/api";
import { usePaginationStore, type Paged } from "@/shared/model";

export const getSellerOrders = async () => {
  const pagination = usePaginationStore();

  return await handler<Paged<SellerOrderProps>>(`/orders/seller/items?page=${pagination.page}&limit=${pagination.LIMIT}`, {
    method: "GET",
  });
};

export const useSellerOrderData = () => {
  const pagination = usePaginationStore();

  pagination.reset();

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => [...queryKeys.sellerItems, pagination.page]),

    queryFn: () => {
      return getSellerOrders();
    },
  });

  return {
    sellerItems: computed(() => data.value?.items ?? []),
    totalPages: computed(() => data.value?.totalPages ?? 0),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
