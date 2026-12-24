import { ref } from "vue";
import { useLocalStorage } from "@vueuse/core";
import { defineStore } from "pinia";

import type { NewOrderPosition } from "@/entities/order";

export const useOrderStore = defineStore("order", () => {
  const clipboard = ref(false);

  const orderItems = useLocalStorage<NewOrderPosition[]>("orderItems", []);
  const orderId = ref("");
  const itemId = ref("");

  return {
    clipboard,
    orderItems,
    orderId,
    itemId,
  };
});
