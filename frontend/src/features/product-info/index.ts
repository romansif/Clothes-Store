export { default as ProductInfo } from "./ui/ProductInfo.vue";
export { default as SizeGuideModal } from "./ui/SizeGuideModal.vue";
export { default as ProductToCart } from "./ui/ProductToCart.vue";

export { sizeGuide, useSizeGuideStore } from "./model/size-guide.store";
export { useProductDescriptionStore } from "./model/product-description.store";
export { addColor, addSize } from "./lib/add-cart-specific";
export { useProductData } from "./lib/use-product-data";
export { isInStock, isInCart } from "./lib/cart-form-helper";
export { formatterSizeGuide, shoesSizes } from "./lib/formatter-size";

export { getProduct } from "./api/get-product";
export { useAddToCart } from "./api/add-to-cart";
