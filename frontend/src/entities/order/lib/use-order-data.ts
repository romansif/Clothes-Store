import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import type { OrderPosition, OrderProps } from "@/entities/order";
import { handler, queryKeys } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

const getAllOrder = () => {
  return handler<OrderProps[]>("/orders", {
    method: "GET",
  });
};

const getOrders = async (userId: string | null) => {
  return await handler<OrderProps[]>(`/orders/${userId}`, {
    method: "GET",
  });
};

const getActiveOrders = async (userId: string | null) => {
  return await handler<OrderProps[]>(`/orders/active/${userId}`, {
    method: "GET",
  });
};

const getOrderItems = async (orderId: string) => {
  return await handler<OrderPosition[]>(`/orders/${orderId}/items`, {
    method: "GET",
  });
};

export const useAllOrdersData = () => {
  const { data: allOrders } = useQuery({
    queryKey: ["allOrders"],
    queryFn: () => getAllOrder(),
  });

  return {
    allOrders: computed(() => allOrders.value ?? []),
  };
};

export const useOrderData = () => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const {
    data: orders,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.orders, userId.value]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getOrders(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
  });

  return {
    orders: computed(() => orders.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useActiveOrderData = () => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const {
    data: activeOrders,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.activeOrders, userId.value]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getActiveOrders(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
  });

  return {
    activeOrders: computed(() => activeOrders.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useOrderItemsData = (orderId: string) => {
  const {
    data: orderItems,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.orderItems, orderId]),

    queryFn: () => {
      if (!orderId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getOrderItems(orderId);
    },

    enabled: computed(() => Boolean(orderId)),
  });

  return {
    orderItems: computed(() => orderItems.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
