import { useAgreeFormStore } from "@/features/cart-item-action";
import type { CartItem } from "@/entities/cart-item";
import { toOrderItem } from "@/entities/order";
import type { NewOrderPosition } from "@/entities/order";

export const saveOrderItems = (orderItems: NewOrderPosition[], product: CartItem) => {
  const store = useAgreeFormStore();

  const index = orderItems.findIndex((item) => item.id === product.id);
  if (index === -1) {
    orderItems.push(toOrderItem(product));
    store.form.agreeMessage = false;
  } else {
    orderItems.splice(index, 1);
  }
};
