import { ref } from "vue";
import { defineStore } from "pinia";

import type { Product } from "@/shared/model";

export const useMyProductItemStore = defineStore("myProductItem", () => {
  const stackInfo = ref(false);
  const stackInfoProduct = ref<Product | null>(null);

  const openStackInfo = (product: Product) => {
    stackInfo.value = !stackInfo.value;

    stackInfoProduct.value = product;
  };

  const closeStackInfo = () => {
    stackInfo.value = false;

    stackInfoProduct.value = null;
  };

  return {
    stackInfo,
    stackInfoProduct,
    openStackInfo,
    closeStackInfo,
  };
});
