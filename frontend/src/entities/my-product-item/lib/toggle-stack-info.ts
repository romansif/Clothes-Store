import { ref } from "vue";

import { stackInfoProduct } from "@/entities/my-product-item";
import type { Product } from "@/shared/model";

export const stackInfo = ref<boolean>(false);

export const openStackInfo = (product: Product) => {
  stackInfo.value = !stackInfo.value;

  stackInfoProduct.value = product;
};

export const closeStackInfo = () => {
  stackInfo.value = false;

  stackInfoProduct.value = null;
};
