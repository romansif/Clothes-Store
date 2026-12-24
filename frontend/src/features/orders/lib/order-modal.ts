import { ref } from "vue";
import { defineStore } from "pinia";

import { useCancelOrderFormStore } from "@/features/orders";
import { useOrderStore } from "@/entities/order";

export const useOrderModalStore = defineStore("orderModal", () => {
  const store = useCancelOrderFormStore();
  const order = useOrderStore();

  const replaceOrder = ref(false);
  const replaceItem = ref(false);

  const openReplaceOrder = (order_id: string) => {
    replaceOrder.value = true;
    order.orderId = order_id;
  };

  const closeReplaceOrder = () => {
    store.reset();

    replaceOrder.value = false;
    order.orderId = "";
    store.form.cancelChoice = "";
  };

  const openReplaceItem = (order_id: string, item_id: string) => {
    replaceItem.value = true;
    order.orderId = order_id;
    order.itemId = item_id;
  };

  const closeReplaceItem = () => {
    store.reset();

    replaceItem.value = false;
    order.orderId = "";
    order.itemId = "";
    store.form.cancelChoice = "";
  };

  return {
    replaceOrder,
    replaceItem,
    openReplaceOrder,
    closeReplaceOrder,
    openReplaceItem,
    closeReplaceItem,
  };
});
