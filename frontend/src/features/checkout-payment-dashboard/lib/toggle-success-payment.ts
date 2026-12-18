import { queryClient, useResetCartSelection } from "@/shared/api";
import { useCheckoutSessionStore  } from "@/shared/model";

export const closeSuccessFull = async () => {
  const { resetSelection } = useResetCartSelection();
  const store = useCheckoutSessionStore()

  store.reset();

  sessionStorage.clear();
  localStorage.removeItem("orderItems");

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
