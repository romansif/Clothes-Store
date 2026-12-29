import { computed, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useAuthStore, usePaginationStore, type Paged, type Product } from "@/shared/model";

export const getMyProducts = async (userId: string | null) => {
  const pagination = usePaginationStore();

  return await handler<Paged<Product>>(`/my/products/${userId}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
    method: "GET",
  });
};

export const useSellerData = () => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);
  const pagination = usePaginationStore();

  watch(
    () => [userId],
    () => pagination.reset(),
    { flush: "sync" },
  );

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: computed(() => [...queryKeys.myProducts, userId.value, pagination.page]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getMyProducts(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
  });

  return {
    myProducts: computed(() => data.value?.items ?? []),
    totalPages: computed(() => data.value?.totalPages ?? 1),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
