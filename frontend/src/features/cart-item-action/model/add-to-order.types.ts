
import type { CartItem, OrderProps } from "@/shared/model";

export type AddToOrderPayload = {
  product: CartItem;
  orderItems: OrderProps[];
};

export type UpdateCartItemPayload = {
  type: "add" | "remove";
  cartItem: CartItem;
};
