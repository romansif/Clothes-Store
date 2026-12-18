import type { CartItem, NewOrderPosition } from "@/shared/model";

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
