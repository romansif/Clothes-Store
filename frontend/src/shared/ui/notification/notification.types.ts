export type NotificationState = "success" | "error";

export type NotificationVariants =
  | "login"
  | "OAuth"
  | "OAuthNotFound"
  | "register"
  | "logout"
  | "delete-user"
  | "create-product"
  | "edit-product"
  | "profile"
  | "password"
  | "delete-product"
  | "add-to-cart"
  | "add-to-favorite"
  | "information"
  | "shipping"
  | "payment"
  | "add-review"
  | "replace-order"
  | "update-order-status"
  | "delete-order"
  | "delete-orders"
  | "edit-address"
  | "delete-address"
  | "edit-payment"
  | "delete-payment"
  | "send-code"
  | "verify-code"
  | "reset-password"
  | "send-mail";

export interface NotificationMessage {
  title: string;
  text: string;
}

export interface NotificationProps {
  variant: NotificationVariants;
  state: NotificationState;
}
