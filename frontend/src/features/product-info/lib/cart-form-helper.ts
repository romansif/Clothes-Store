import type { CartItem } from "@/entities/cart-item";
import type { Product } from "@/shared/model";

export const isInStock = (product: Product) => {
  if (!product?.id || !product.variants) return;

  return product.variants.reduce((sum, variant) => sum + (variant.count ?? 0), 0);
};

export const isInCart = (cart: CartItem[], product: Product) => {
  if (!cart || !product?.id) return;

  return cart.find((item) => item.productId === product.id);
};
