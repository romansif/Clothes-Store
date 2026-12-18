import { ref } from "vue";
import { defineStore } from "pinia";
import { useLocalStorage } from "@vueuse/core";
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
