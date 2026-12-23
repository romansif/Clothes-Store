import { useResetCartSelection } from "@/shared/api";
import { useCheckoutSessionStore, useOrderStore } from "@/shared/model";
import { useQueryClient } from "@tanstack/vue-query";

export const useCloseSuccess = () => {
  const checkout = useCheckoutSessionStore();
  const order = useOrderStore();
  const queryClient = useQueryClient();
  const { resetSelection } = useResetCartSelection();

  return async () => {
    checkout.reset();
    order.orderItems = [];
    sessionStorage.clear();

    await Promise.all([
      resetSelection(),

      queryClient.invalidateQueries({ queryKey: ["cart"] }),
      queryClient.invalidateQueries({ queryKey: ["products"] }),
      queryClient.invalidateQueries({ queryKey: ["orders"] }),
      queryClient.invalidateQueries({ queryKey: ["activeOrders"] }),
    ]);
  }
};
