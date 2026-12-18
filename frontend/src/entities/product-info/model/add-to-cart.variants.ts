import { useCartFormStore } from "@/entities/product-info";
import type { ColorItem, Product, Size } from "@/shared/model";

export const addToCartVariants = () => {
  const store = useCartFormStore()

  const isColorAvailable = (color: ColorItem, product: Product) =>
    product.variants.some(
      (v) =>
        v.hex === color.hex &&
        (!store.form.sizes || v.size === store.form.sizes) &&
        Number(v.count) > 0,
    );

  const isSizeAvailable = (size: Size, product: Product) =>
    product.variants.some(
      (p) =>
        p.size === size.name &&
        (!store.form.colors?.hex || p.hex === store.form.colors.hex) &&
        Number(p.count) > 0,
    );

  const selectedColorClass = (color: ColorItem, product: Product, role: string) => {
    const available = role !== "Seller" && isColorAvailable(color, product);

    return [
      "w-[62px] h-[62px] transition duration-500 border-2 border-dashed border-[#A3A3A3]",
      {
        "scale-110": store.form.colors?.hex === color.hex,
        "hover:scale-110 cursor-pointer": available,
        "opacity-70 grayscale-[0.8] cursor-not-allowed pointer-events-none scale-95 border-dashed border-gray-300 bg-gray-50 text-gray-400":
          !available,
      },
    ];
  };

  const selectedSizesClass = (size: Size, product: Product, role: string) => {
    const available = role !== "Seller" && isSizeAvailable(size, product);

    return [
      size.class,
      "w-[61px] h-[61px] transition duration-500 border-dashed",
      {
        "scale-110": store.form.sizes === size.name,
        "hover:scale-110 cursor-pointer": available,
        "opacity-70 grayscale-[0.8] cursor-not-allowed pointer-events-none scale-95 border-dashed border-gray-300 bg-gray-50 text-gray-400":
          !available,
      },
    ];
  };

  return {
    isColorAvailable,
    isSizeAvailable,
    selectedColorClass,
    selectedSizesClass,
  };
};
