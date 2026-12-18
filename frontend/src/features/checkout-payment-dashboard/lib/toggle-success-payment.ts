import { queryClient, useResetCartSelection } from "@/shared/api";
import { useCheckoutSessionStore, useOrderStore } from "@/shared/model";

export const closeSuccessFull = async () => {
  const checkout = useCheckoutSessionStore();
  const order = useOrderStore();

  const { resetSelection } = useResetCartSelection();

  checkout.reset();
  order.orderItems = [];
  sessionStorage.clear();

  await Promise.all([
    resetSelection(),

    queryClient.invalidateQueries({ queryKey: ["cart"] }),
    queryClient.invalidateQueries({ queryKey: ["products"] }),
    queryClient.invalidateQueries({ queryKey: ["orders"] }),
    queryClient.invalidateQueries({ queryKey: ["activeOrders"] }),
    queryClient.invalidateQueries({ queryKey: ["payments"] }),
    queryClient.invalidateQueries({ queryKey: ["userAddresses"] }),
  ]);
};
