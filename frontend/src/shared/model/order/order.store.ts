import { ref } from "vue";
import { defineStore } from "pinia";
import type { NewOrderPosition } from "@/shared/model";

export const useOrderStore = defineStore("orderStore", () => {
  const orderItems = ref<NewOrderPosition[]>([]);
  const orderId = ref("");
  const itemId = ref("");

  return {
    orderItems,
    orderId,
    itemId,
  };
});
