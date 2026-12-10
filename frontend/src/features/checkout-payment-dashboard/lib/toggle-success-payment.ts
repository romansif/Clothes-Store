import { queryClient, useResetCartSelection } from "@/shared/api";
import { resetCheckoutSession } from "@/shared/model";

export const closeSuccessFull = async () => {
  const { resetSelection } = useResetCartSelection();

  resetCheckoutSession();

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
