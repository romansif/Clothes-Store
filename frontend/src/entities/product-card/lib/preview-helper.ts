import type { Product } from "@/shared/model";

export const previewHelper = () => {
  const productPreview = (product: Product | undefined, index?: number) => {
    if (!product) {
      throw new Error("Product not found");
    } else if (index) {
      return `${import.meta.env.VITE_SUPABSE_STORAGE}/${product.images[index]}`;
    } else {
      return `${import.meta.env.VITE_SUPABSE_STORAGE}/${product.images[0]}`;
    }
  };

  const hoverSrc = (product: Product) => {
    return isOutOfStack(product) ? undefined : productPreview(product, 1);
  };

  const isOutOfStack = (product: Product) => {
    return product.variants.every((v) => v.count === 0);
  };

  return {
    productPreview,
    hoverSrc,
    isOutOfStack,
  };
};
