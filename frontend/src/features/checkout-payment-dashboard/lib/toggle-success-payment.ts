import { useQueryClient } from "@tanstack/vue-query";

import { useOrderStore } from "@/entities/order";
import { queryKeys, useResetCartSelection } from "@/shared/api";
import { useCheckoutSessionStore } from "@/shared/model";

export const useCloseSuccess = () => {
  const checkout = useCheckoutSessionStore();
  const order = useOrderStore();
  const queryClient = useQueryClient();
  const { resetSelection } = useResetCartSelection();

  return async () => {
    checkout.reset();
    order.orderItems = [];

    await Promise.all([
      resetSelection(),

      queryClient.invalidateQueries({ queryKey: queryKeys.cart }),
      queryClient.invalidateQueries({ queryKey: queryKeys.products }),
      queryClient.invalidateQueries({ queryKey: queryKeys.orders }),
      queryClient.invalidateQueries({ queryKey: queryKeys.activeOrders }),
    ]);
  };
};
