import { useCartFormStore } from "@/entities/product-info";
import type { ColorItem, Product, Size, User } from "@/shared/model";

export const addColor = (color: ColorItem, user: User, product: Product) => {
  const store = useCartFormStore()

  const isNotBuyer = user.role !== "Buyer";
  const hasStock = product.variants.some(
    (v) =>
      v.hex === color.hex &&
      (!store.form.sizes || v.size === store.form.sizes) &&
      Number(v.count) < 0,
  );

  if (isNotBuyer || hasStock) {
    return;
  }
  store.form.colors = { hex: color.hex, colorName: color.colorName };
};

export const addSize = (size: Size, user: User, product: Product) => {
  const store = useCartFormStore()

  const isNotBuyer = user.role !== "Buyer";
  const hasStock = product.variants.some(
    (p) =>
      p.size === size.name &&
      (!store.form.colors?.hex || p.hex === store.form.colors.hex) &&
      Number(p.count) < 0,
  );

  if (isNotBuyer || hasStock) {
    return;
  }
  store.form.sizes = size.name;
};
