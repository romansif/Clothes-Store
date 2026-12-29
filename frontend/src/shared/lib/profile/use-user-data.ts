import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useAuthStore, type User } from "@/shared/model";

const getUser = async (userId: string | null) => {
  return await handler<User>(`/users/${userId}`, {
    method: "GET",
  });
};

export const useUserData = () => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const {
    data: user,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.user, userId.value]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getUser(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
  });

  return {
    user,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
