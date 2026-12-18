import { ref } from "vue";
import { useLocalStorage } from "@vueuse/core";
import { defineStore } from "pinia";

import type { NewOrderPosition } from "@/shared/model";

export const useOrderStore = defineStore("order", () => {
  const orderItems = useLocalStorage<NewOrderPosition[]>("orderItems", []);
  const orderId = ref("");
  const itemId = ref("");

  return {
    orderItems,
    orderId,
    itemId,
  };
});
