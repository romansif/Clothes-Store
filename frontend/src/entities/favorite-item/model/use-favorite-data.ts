import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import type { FavoriteItem } from "@/entities/favorite-item";
import { handler, queryKeys } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

const getFavoriteProducts = async (userId: string | null) => {
  return await handler<FavoriteItem[]>(`/favorites/${userId}`, {
    method: "GET",
  });
};

export const useFavoriteData = () => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const {
    data: favorite,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.favorite, userId.value]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getFavoriteProducts(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
  });

  return {
    favorite: computed(() => favorite.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
