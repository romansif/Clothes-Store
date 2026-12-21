import { handler } from "@/shared/api";
import { computed, watch } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { type Paged, type Product, useAuthStore, usePaginationStore } from "@/shared/model";

export const getMyProducts = async (userId: string) => {
  const pagination = usePaginationStore()

  return await handler<Paged<Product>>(`/my/products/${userId}?page=${pagination.page}&limit=${pagination.LIMIT}`, {
    method: "GET",
  });
};

export const useMyProductsData = () => {
  const auth = useAuthStore();
  const userId = auth.userId;
  const pagination = usePaginationStore()

  watch(
      () => [userId],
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
    queryKey: computed(() => ["myProducts", userId, pagination.page]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getMyProducts(userId);
    },

    enabled: computed(() => Boolean(userId)),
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
