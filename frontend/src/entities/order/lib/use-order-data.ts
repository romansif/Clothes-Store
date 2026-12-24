import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import type { OrderPosition, OrderProps } from "@/entities/order";
import { handler } from "@/shared/api";
import { useAuthStore } from "@/shared/model";

const getAllOrder = () => {
  return handler<OrderProps[]>("/orders", {
    method: "GET",
  });
};

const getOrders = async (userId: string) => {
  return await handler<OrderProps[]>(`/orders/${userId}`, {
    method: "GET",
  });
};

const getActiveOrders = async (userId: string) => {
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
  const userId = auth.userId;

  const {
    data: orders,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["orders", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getOrders(userId);
    },

    enabled: computed(() => Boolean(userId)),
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
  const userId = auth.userId;

  const {
    data: activeOrders,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["activeOrders", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getActiveOrders(userId);
    },

    enabled: computed(() => Boolean(userId)),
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
    queryKey: computed(() => ["orderItems", orderId]),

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
