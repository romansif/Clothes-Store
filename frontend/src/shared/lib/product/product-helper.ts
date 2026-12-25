import { ref } from "vue";
import { useI18n } from "vue-i18n";

import { useProductStore, useSizesStore } from "@/shared/model";
import type { Product } from "@/shared/model";

type FavoriteItem = {
  id: string;
  userId: string;
  productId: string;
  created_at: string;
  sellerId: string;
};

export const productHelper = () => {
  const store = useProductStore();
  const sizes = useSizesStore();
  const { t } = useI18n();

  const getProductId = (product: Product): string => {
    return product.productId ?? product.id ?? "";
  };

  const isFavorite = (favorite: FavoriteItem[], product: Product, userId: string | undefined | null) => {
    const productId = getProductId(product);

    if (!favorite) return;

    return favorite.some((item) => item.productId === productId && item.userId === userId) ?? false;
  };

  const onFilesSelected = (event?: Event) => {
    const target = event?.target as HTMLInputElement;
    if (!target.files || target.files.length === 0 || store.currentIndex === null) {
      return;
    }

    const file = target.files[0];
    const index = store.currentIndex;

    if (index === null || index === undefined) return;

    if (store.imageFiles) {
      store.imageFiles[index] = file;
    }
    if (store.itemPreview) {
      store.itemPreview[index] = URL.createObjectURL(file);
    }

    target.value = "";
  };

  const copyProduct = (p: Product): Product => ({ ...p, images: [...p.images] });

  const changeImg = (product: Product, index: number) => {
    const galleryProduct = ref<Product>(copyProduct(product));
    const images = galleryProduct.value.images;

    const realIndex = index + 1;

    const mainPath = images[0];

    images[0] = images[realIndex];
    images[realIndex] = mainPath;

    store.activeProductImg = `${import.meta.env.VITE_SUPABSE_STORAGE}/${images[0]}`;
  };

  const productInfoPreview = (product: Product) => {
    if (!product) {
      throw new Error("Product not found");
    }
    if (product && product.images && product.images[0]) {
      return `${import.meta.env.VITE_SUPABSE_STORAGE}/${product.images[0]}`;
    }
  };

  const angelCards = (product: Product): string[] => {
    if (!product?.images?.length) {
      throw new Error("Product not found");
    }

    if (product && product.images && product.images.length > 0) {
      return product.images.slice(1).map((img) => `${import.meta.env.VITE_SUPABSE_STORAGE}/${img}`);
    }
    return [];
  };

  const pureCards = (product: Product): string[] => {
    if (!product?.images?.length) {
      throw new Error("Product not found");
    }

    if (product && product.images && product.images.length > 0) {
      return product.images.slice(0).map((img) => `${import.meta.env.VITE_SUPABSE_STORAGE}/${img}`);
    }
    return [];
  };

  const firstVariant = (id: string, array: Product[]) => {
    if (!array) {
      throw new Error("Product not found");
    }

    const product = array?.find((p) => p.id === id);
    if (product && product.variants && product.variants[0]) {
      return product.variants[0];
    }
    return;
  };

  const firstColor = (id: string, array: Product[]) => {
    if (!array) {
      throw new Error("Product not found");
    }

    const product = array?.find((p) => p.id === id);
    if (product && product.colors && product.colors[0]) {
      return product.colors[0];
    }
    return;
  };

  const colorsOf = (product: Product) => {
    if (!product) {
      throw new Error("Product not found");
    }

    if (product && product.colors && product.colors.length > 0) {
      return product.colors;
    }
    return [];
  };

  const colorNamesOf = (product: Product): string => {
    if (!product) {
      throw new Error("Product not found");
    }

    if (product && product.colors && product.colors.length > 0) {
      return product.colors.map((color) => color.colorName).join(", ");
    }
    return "";
  };

  const sizeNamesOf = (product: Product): string => {
    if (!product) {
      throw new Error("Product not found");
    }

    if (Array.isArray(product.sizes) && product.sizes.length > 0) {
      return product.sizes.map((size) => size).join(", ");
    }
    return "";
  };

  const isAvailableSizes = (product: Product) => {
    if (!product.sizes) {
      return [];
    }
    return sizes.SIZES.filter((size) => product.sizes.includes(size.name));
  };

  const variantsInfo = (
    form: {
      colors: {
        hex: string;
        colorName: string;
      };
      sizes: string;
    },
    product: Product,
  ) => {
    const variantsList = product?.variants || [];

    const totalCount = variantsList.find((v) => v.hex === form.colors.hex && v.size === form.sizes);

    const count = totalCount?.count ?? 0;

    if (count < 4 && count !== 0) {
      return t("product.onlyLeft", count);
    } else if (form.colors.hex && form.sizes) {
      return t("product.inStock", count);
    } else if (count === 0) {
      return t("product.selectSpecific");
    }
  };

  const uniqueColors = (product: Product) => {
    return [
      ...new Map(
        product.variants.map((variant) => [
          variant.colorName,
          {
            colorName: variant.colorName,
            hex: variant.hex,
          },
        ]),
      ).values(),
    ];
  };

  const uniqueSizes = (product: Product) => {
    return [...new Set(product.variants.map((variant) => variant.size))];
  };

  return {
    getProductId,
    isFavorite,
    onFilesSelected,

    productInfoPreview,
    angelCards,

    changeImg,

    pureCards,
    firstVariant,
    firstColor,
    colorsOf,
    colorNamesOf,
    sizeNamesOf,

    isAvailableSizes,
    variantsInfo,

    uniqueColors,
    uniqueSizes,
  };
};
