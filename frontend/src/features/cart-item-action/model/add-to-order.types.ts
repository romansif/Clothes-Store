
import type { CartItem, OrderProps } from "@/shared/model";

export type AddToOrderPayload = {
  product: CartItem;
  orderItems: OrderProps[];
};

