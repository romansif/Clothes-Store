import { handler } from "@/shared/api";
import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";
import { type Product, useAuthStore } from "@/shared/model";

export const getMyProducts = async (userId: string) => {
  return await handler<Product[]>(`/my/products/${userId}`, {
    method: "GET",
  });
};

export const useMyProductsData = () => {
  const auth = useAuthStore();
  const userId = auth.userId;

  const {
    data: myProducts,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["myProducts", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getMyProducts(userId);
    },

    enabled: computed(() => Boolean(userId)),
  });

  return {
    myProducts: computed(() => myProducts.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
