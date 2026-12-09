export { default as ProductInfo } from "./ui/ProductInfo.vue";
export { default as SizeGuideModal } from "./ui/SizeGuideModal.vue";
export { default as ProductToCart } from "./ui/ProductToCart.vue";

export { sizeGuide } from "./model/size-guide.store"
export { toggleSizeGuide, sizeGuideModel } from "./model/toggle-size-guide";

export { addColor, addSize } from "./lib/add-cart-specific";
export { clearCartForm } from "./lib/clear-cart-form";
export { toggleReadMore, fullDescription } from "./lib/toggle-more-info";
export { useProductData } from "./lib/use-product-data";
export { isInStock, isInCart } from "./lib/cart-form-helper";
export { formatterSizeGuide, shoesSizes, unit } from "./lib/formatter-size";

export { getProduct } from "./api/get-product"
export { useAddToCart } from "./api/add-to-cart"
export { useStartConversation } from "./api/start-conversation"
