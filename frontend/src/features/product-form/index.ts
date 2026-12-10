export { default as EditImageUpload } from "./ui/EditImageUpload.vue";
export { default as EditVariants } from "./ui/EditVariants.vue";
export { default as CreateImageUpload } from "./ui/CreateImageUpload.vue";
export { default as CreateVariants } from "./ui/CreateVariants.vue";

export type * from "./model/edit-product.types";

export {
  useEditProductColors,
  useEditProductImages,
  useEditProductInfo,
  useEditProductQuantity,
} from "./api/update-product";
export { useCreateProduct } from "./api/create-product";
