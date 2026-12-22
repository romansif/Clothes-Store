import type { FavoriteItem, Product } from "@/shared/model";

export const previewHelper = () => {
  const getProductId = (product: Product): string => {
    return product.productId ?? product.id ?? "";
  };

  const productPreview = (product: Product | undefined, index: number) => {
    if (!product) {
      throw new Error("Product not found");
    } else if (index !== undefined || null) {
      return `${import.meta.env.VITE_SERVER_URL}/${product.images[index]}`;
    } else {
      return `${import.meta.env.VITE_SERVER_URL}/${product.images[0]}`;
    }
  };

  const hoverSrc = (product: Product) => {
    return isOutOfStack(product) ? undefined : productPreview(product, 1)
  };

  const isOutOfStack = (product: Product) => {
    return product.variants.every((v) => v.count === 0);
  };

  const isFavorite = (favorite: FavoriteItem[], product: Product, userId: string | undefined) => {
    const productId = getProductId(product);

    if (!favorite) return;

    return favorite.some((item) => item.productId === productId && item.userId === userId) ?? false;
  };

  return {
    getProductId,
    productPreview,
    hoverSrc,
    isOutOfStack,
    isFavorite,
  };
};
