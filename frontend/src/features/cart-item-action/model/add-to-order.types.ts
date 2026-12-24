import type { CartItem } from "@/entities/cart-item";
import type { NewOrderPosition } from "@/entities/order";

export type AddToOrderPayload = {
  product: CartItem;
  orderItems: NewOrderPosition[];
};

export interface AgreeFormErrorMessage {
  agree: string;
}

export interface AgreeFormError {
  agree: boolean;
  agreeMessage: boolean;
}
