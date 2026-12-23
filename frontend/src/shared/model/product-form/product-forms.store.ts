import { reactive, ref } from "vue";
import { defineStore } from "pinia";

import {
  useProductStore,
  type ColorItem,
  type MoreCreateItemFormErrorMessage,
  type ProductForm,
  type ProductFormErrorMessage,
  type Variant,
} from "@/shared/model";

export const emptyForm = (): ProductForm => ({
  title: "",
  category: "",
  material: "",
  description: "",
  price: 0,
  gender: "",
  sku: "",
  quantity: 0,
  collections: { season: "", condition: "", name: "" },
});

export const emptyErrors = (): ProductFormErrorMessage => ({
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

export const emptyMoreForm = () => ({
  colors: [] as ColorItem[],
  sizes: [] as string[],
  variants: [] as Variant[],
});

export const moreEmptyErrors = (): MoreCreateItemFormErrorMessage => ({
  colors: "",
  sizes: "",
  variants: "",
});

export const useProductFormStore = defineStore("productForm", () => {
  const product = useProductStore();

  const countMode = ref<string>("SAME");
  const productForm = ref<ProductForm>(emptyForm());
  const moreItemForm = reactive(emptyMoreForm());
  const productErrors = ref<ProductFormErrorMessage>(emptyErrors());
  const moreItemErrors = ref<MoreCreateItemFormErrorMessage>(moreEmptyErrors());

  const reset = () => {
    product.imageFiles = [];
    productForm.value = emptyForm();
    Object.assign(moreItemForm, emptyMoreForm());
    resetErrors();
  };

  const resetErrors = () => {
    productErrors.value = emptyErrors();
    Object.assign(moreItemErrors.value, moreEmptyErrors());
  };

  return {
    countMode,
    productForm,
    moreItemForm,
    productErrors,
    moreItemErrors,
    reset,
    resetErrors,
  };
});
