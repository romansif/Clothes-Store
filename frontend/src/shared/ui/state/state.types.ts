export type StateVariant =
  | "product"
  | "user"
  | "season-list"
  | "week-list"
  | "year-list"
  | "products"
  | "seller-products"
  | "cart"
  | "favorite"
  | "reviews"
  | "orders"
  | "addresses"
  | "payments"
  | "seller-orders";

export type LoaderVariant = "addresses" | "payments"

export interface EmptyStateMessageProps {
  title: string;
  text: string;
}
