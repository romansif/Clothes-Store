import { useResetCartSelection } from "@/shared/api";
import { resetCheckoutSession } from "@/shared/model";
import { queryClient } from "@/shared/api";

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
    queryClient.invalidateQueries({ queryKey: ["userAddresses"] })
  ]);
};
