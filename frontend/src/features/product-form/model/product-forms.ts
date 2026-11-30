import { reactive, ref } from "vue";

import type { MoreCreateItemFormErrorMessage, ProductForm, ProductFormErrorMessage } from "@/features/product-form";
import type {ColorItem, Variant} from "@/shared/model";

export const createProductForm = ref<ProductForm>({
  title: "",
  category: "",
  material: "",
  description: "",
  price: 0,
  gender: "",
  sku: "",
  quantity: 0,
  collections: {
    season: "",
    condition: "",
    name: "",
  },
});

export const moreCreateItemForm = reactive({
  colors: [] as ColorItem[],
  sizes: [] as string[],
  variants: [] as Variant[],
});

export const createProductFormErrorMessages = ref<ProductFormErrorMessage>({
  title: "",
  category: "",
  material: "",
  description: "",
  price: "",
  gender: "",
  sku: "",
  quantity: "",
  collections: "",
});

export const moreCreateItemFormErrorMessages = ref<MoreCreateItemFormErrorMessage>({
  colors: "",
  sizes: "",
  variants: "",
});
