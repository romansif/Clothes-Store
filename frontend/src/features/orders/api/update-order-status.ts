import { useMutation, useQueryClient } from "@tanstack/vue-query";

import type { SellerOrderProps } from "@/entities/order";
import { handler, queryKeys } from "@/shared/api";
import { useBaseModals } from "@/shared/ui/notification";

const NEXT_STATUS: Record<string, string> = {
  Convene: "Congregate",
  Congregate: "Sent",
  Sent: "En Route",
  "En Route": "Delivered",
};

export const useUpdateOrderStatus = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();

  const {
    mutate: updateOrderStatus,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["updateOrderStatus"],
    mutationFn: async (item: SellerOrderProps) => {
      const next = NEXT_STATUS[item.status];
      if (!item.orderId || !item.id || !next) {
        throw new Error("Нельзя обновить статус позиции");
      }

      await handler(`/orders/${item.orderId}/items/${item.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: next,
        }),
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "update-order-status", state: "success" });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.orders }),
        queryClient.invalidateQueries({ queryKey: queryKeys.orderItems }),
        queryClient.invalidateQueries({ queryKey: queryKeys.sellerItems }),
      ]);
    },

    onError: async () => {
      await openNotify({ variant: "update-order-status", state: "error" });
    },
  });

  return {
    updateOrderStatus,
    isPending,
    isError,
  };
};
