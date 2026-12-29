import { computed } from "vue";

import type { CartItem } from "@/entities/cart-item";
import type { Product } from "@/shared/model";
import {imageUrl} from "@/shared/lib";

export const useCheckoutOrder = (product: Product, checkoutItems: CartItem[]) => {
  const item = computed(() => checkoutItems.find((row) => row.id === product?.id) ?? (product as CartItem));

  const preview = computed(() => {
    const image = item.value?.images?.[0];
    return image ?  imageUrl(image) : undefined;
  });

  const linePrice = computed(() => Number(item.value?.price) * Number(item.value?.quantity));

  return {
    item,
    preview,
    linePrice,
  };
};
