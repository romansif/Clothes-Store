
import type {CartItem, NewOrderPosition} from "@/shared/model";

export type AddToOrderPayload = {
  product: CartItem;
  orderItems: NewOrderPosition[];
};

