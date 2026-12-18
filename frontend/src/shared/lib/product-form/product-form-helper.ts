import { ref } from "vue";
import namer from "color-namer";

import { useProductFormStore, type Product } from "@/shared/model";

const countMode = ref<string>("SAME");

export const productFormHelper = () => {
  const store = useProductFormStore();

  const toggleAllVariants = () => {
    const quantity = Number(store.productForm.quantity);
    if (!quantity) {
      return;
    }

    store.moreItemForm.variants = [];

    store.moreItemForm.colors.forEach((color) => {
      store.moreItemForm.sizes.forEach((size) => {
        store.moreItemForm.variants.push({
          hex: color.hex,
          colorName: color.colorName,
          size: size,
          count: quantity,
        });
      });
    });
  };

  const toggleQuantity = (hex: string, colorName: string, size: string) => {
    let item = store.moreItemForm.variants.find((v) => v.hex === hex && v.size === size);

    if (!item) {
      item = {
        hex,
        colorName,
        size,
        count: 0,
      };
      store.moreItemForm.variants.push(item);
    }
    return item;
  };

  const toggleColor = (color: string, eventOrColor: Event | string) => {
    if (!Array.isArray(store.moreItemForm.colors)) {
      store.moreItemForm.colors = [];
    }

    if (
      eventOrColor instanceof Event &&
      eventOrColor.target instanceof HTMLInputElement &&
      eventOrColor.target.type === "color"
    ) {
      const hexColor = eventOrColor.target.value;
      if (!hexColor) return;

      const exists = store.moreItemForm.colors.some((c) =>
        typeof c === "string" ? c === hexColor : c.hex === hexColor,
      );

      if (!exists) {
        const names = namer(hexColor);
        const colorName = names.ntc[0].name;

        store.moreItemForm.colors.push({
          hex: hexColor,
          colorName: colorName,
        });
      }
      return;
    }

    const index = store.moreItemForm.colors.findIndex((c) => (typeof c === "string" ? c === color : c.hex === color));
    if (typeof eventOrColor === "string") {
      return;
    }
    if (index !== -1) {
      store.moreItemForm.colors.splice(index, 1);
    }
  };

  const toggleSize = (sizeName: string) => {
    const index = store.moreItemForm.sizes.indexOf(sizeName);
    if (!Array.isArray(store.moreItemForm.sizes)) {
      store.moreItemForm.sizes = [];
    }
    if (index === -1) {
      store.moreItemForm.sizes.push(sizeName);
    } else {
      store.moreItemForm.sizes.splice(index, 1);
    }
  };

  const variantCount = (product: Product, colorName: string, size: string) =>
    product.variants.find((variant) => variant.colorName === colorName && variant.size === size)?.count ?? 0;

  return {
    countMode,
    toggleAllVariants,
    toggleQuantity,
    toggleColor,
    toggleSize,
    variantCount,
  };
};
