import type { DeleteModalTypes } from "@/shared/model";

export const DELETE_MODAL_MESSAGES: Record<DeleteModalTypes, string> = {
  EXIT: "confirm.logout",
  DELETE_ACCOUNT: "confirm.deleteAccount",
  DELETE_CART_ITEM: "confirm.deleteCartItem",
  DELETE_PRODUCT_ITEM: "confirm.deleteProduct",
  DELETE_SAVED_ADDRESS: "confirm.deleteAddress",
  DELETE_SAVED_CARD: "confirm.deleteCard",
  DELETE_ORDERS: "confirm.deleteOrders",
};
