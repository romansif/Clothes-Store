export { default as MyProductItem } from "./ui/MyProductItem.vue";
export { default as StackInfoModal } from "./ui/StackInfoModal.vue";

export { stackInfoProduct } from "./model/stack-info-product";
export { useAllStackInfo, useColorStackInfo, groupedVariants } from "./lib/use-stack-info";
export { openStackInfo, closeStackInfo, stackInfo } from "./lib/toggle-stack-info";
