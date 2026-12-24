import type { ColorItem, ImageItem } from "@/shared/model";

export type NewOrderPosition = Pick<
  OrderPosition,
  "id" | "productId" | "title" | "category" | "description" | "sku" | "price" | "quantity" | "size" | "color" | "images"
>;

export interface OrderPosition {
  id: string;
  orderId: string;
  productId: string;
  title: string;
  images?: ImageItem;
  sku: string;
  price: number;
  quantity: number;
  total_price: number;
  status: string;
  processed_at: string;
  date_created_at: string;
  time_created_at: string;
  created_at: string;
  date_processed_at: string;
  time_processed_at: string;
  cancelled_at: string;
  date_cancelled_at: string;
  time_cancelled_at: string;
  cause_replace: string;
  congregate_at: string;
  date_congregate_at: string;
  time_congregate_at: string;
  sent_at: string;
  date_sent_at: string;
  time_sent_at: string;
  delivered_at: string;
  date_delivered_at: string;
  time_delivered_at: string;
  size: string;
  color: ColorItem;
  category: string;
  material: string;
  gender: string;
  description: string;
}

export interface OrderProps {
  id: string;
  userId: string;
  orderTotal: number;
  delivery: string;
  status: string;
  processed_at: string;
  date_created_at: string;
  time_created_at: string;
  cause_replace: string;
  cancelled_at: string;
  date_cancelled_at: string;
  time_cancelled_at: string;
  created_at: string;
  date_processed_at: string;
  time_processed_at: string;
  congregate_at: string;
  date_congregate_at: string;
  time_congregate_at: string;
  sent_at: string;
  date_sent_at: string;
  time_sent_at: string;
  delivered_at: string;
  date_delivered_at: string;
  time_delivered_at: string;
  addressId: string;
  contactId: string;
  paymentId: string;
  idempotencyKey: string;
  deliveryInfo: string;
}

export interface SellerOrderProps {
  id: string;
  orderId: string;
  productId: string;
  status: string;
  quantity: number;
  price: number;
  total_price: number;
  title: string;
  description: string;
  category: string;
  gender: string;
  material: string;
  sku: string;
  size: string;
  color: ColorItem;
  images?: ImageItem;
  created_at: string;
  date_created_at: string;
  time_created_at: string;
  processed_at: string | null;
  date_processed_at: string | null;
  time_processed_at: string | null;
  cancelled_at: string | null;
  date_cancelled_at: string | null;
  time_cancelled_at: string | null;
  congregate_at: string;
  date_congregate_at: string;
  time_congregate_at: string;
  sent_at: string;
  date_sent_at: string;
  time_sent_at: string;
  delivered_at: string;
  date_delivered_at: string;
  time_delivered_at: string;
  cause_replace: string | null;
  order: SellerOrderInfo;
}

export interface SellerOrderInfo {
  id: string;
  status: string;
  delivery: string;
  created_at: string;
  date_created_at: string;
  time_created_at: string;
  congregate_at: string;
  date_congregate_at: string;
  time_congregate_at: string;
  processed_at: string | null;
  date_processed_at: string | null;
  time_processed_at: string | null;
  sent_at: string;
  date_sent_at: string;
  time_sent_at: string;
  delivered_at: string;
  date_delivered_at: string;
  time_delivered_at: string;
}
