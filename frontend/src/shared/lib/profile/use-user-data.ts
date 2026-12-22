import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { useAuthStore, type User } from "@/shared/model";

const getUsers = async () => {
  return await handler<User[]>("/users", {
    method: "GET",
  });
};

const getUser = async (userId: string) => {
  return await handler<User>(`/users/${userId}`, {
    method: "GET",
  });
};

export const useUsersData = () => {
  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUsers(),
  });

  return {
    users: computed(() => users.value ?? []),
  };
};

export const useUserData = () => {
  const auth = useAuthStore();
  const userId = auth.userId;

  const {
    data: user,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["user", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getUser(userId);
    },

    enabled: computed(() => Boolean(userId)),
  });

  return {
    user,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
