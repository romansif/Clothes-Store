import { ref } from "vue";

import type { NewOrderPosition } from "@/shared/model";

const orderItems = ref<NewOrderPosition[]>([]);

const orderId = ref<string>("");
const itemId = ref<string>("");

export const orderStore = () => {
  return {
    orderItems,
    orderId,
    itemId,
  };
};
