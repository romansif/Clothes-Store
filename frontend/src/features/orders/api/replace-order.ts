import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { replaceOrderSchema, useCancelOrderFormStore, useOrderModalStore } from "@/features/orders";
import { useOrderStore } from "@/entities/order";
import {handler, queryKeys} from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";

export const useReplaceOrder = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useCancelOrderFormStore();
  const actions = useOrderModalStore();
  const order = useOrderStore();

  const {
    mutate: replaceOrder,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["replaceOrder"],
    mutationFn: async () => {
      const result = replaceOrderSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);
        throw result.error;
      }

      const date = new Date();
      const dateCreated = date.toLocaleDateString();
      const time = date.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      });

      return await handler(`/orders/${order.orderId}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: "Cancelled",
          cause_replace: store.form.cancelChoice,
          cancelled_at: date,
          date_cancelled_at: dateCreated,
          time_cancelled_at: time,
        }),
      });
    },

    onSuccess: async () => {
      store.reset();

      await Promise.all([
        await queryClient.invalidateQueries({ queryKey: queryKeys.orders }),
        await queryClient.invalidateQueries({ queryKey: queryKeys.activeOrders }),
      ]);

      await openNotify({ variant: "replace-order", state: "success" });

      actions.closeReplaceOrder();
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "replace-order", state: "error" });
    },
  });

  return {
    replaceOrder,
    isPending,
    isError,
  };
};

export const useDeleteOrder = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();

  const { mutate: deleteOrder, isPending } = useMutation({
    mutationKey: ["deleteOrder"],
    mutationFn: async (id: string) => {
      return await handler(`/orders/${id}`, {
        method: "DELETE",
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "replace-order", state: "success" });

      await queryClient.invalidateQueries({ queryKey: queryKeys.orders });
    },

    onError: async () => {
      await openNotify({ variant: "replace-order", state: "error" });
    },
  });

  return {
    deleteOrder,
    isPending,
  };
};

export const useReplaceOrderItem = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useCancelOrderFormStore();
  const actions = useOrderModalStore();
  const order = useOrderStore();

  const {
    mutate: replaceItem,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["replaceItem"],
    mutationFn: async () => {
      const result = replaceOrderSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);
        return;
      }

      const date = new Date();
      const dateCreated = date.toLocaleDateString();
      const time = date.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      });

      return await handler(`/orders/${order.orderId}/items/${order.itemId}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: "Cancelled",
          cause_replace: store.form.cancelChoice,
          cancelled_at: date,
          date_cancelled_at: dateCreated,
          time_cancelled_at: time,
        }),
      });
    },

    onSuccess: async () => {
      store.reset();

      await Promise.all([
        await queryClient.invalidateQueries({ queryKey: queryKeys.orders }),
        await queryClient.invalidateQueries({ queryKey: queryKeys.activeOrders }),
      ]);

      await openNotify({ variant: "replace-order", state: "success" });

      actions.closeReplaceItem();
    },

    onError: async (err) => {
      applyErrors(err, store.errors);

      await openNotify({ variant: "replace-order", state: "error" });
    },
  });

  return {
    replaceItem,
    isPending,
    isError,
  };
};
