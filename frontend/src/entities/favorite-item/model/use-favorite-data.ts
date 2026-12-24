import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import type { FavoriteItem } from "@/entities/favorite-item";
import { handler } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

const getFavoriteProducts = async (userId: string) => {
  return await handler<FavoriteItem[]>(`/favorites/${userId}`, {
    method: "GET",
  });
};

export const useFavoriteData = () => {
  const auth = useAuthStore();
  const userId = auth.userId;

  const {
    data: favorite,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["favorite", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getFavoriteProducts(userId);
    },

    enabled: computed(() => Boolean(userId)),
  });

  return {
    favorite: computed(() => favorite.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
