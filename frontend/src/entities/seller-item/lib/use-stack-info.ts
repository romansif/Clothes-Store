import { computed } from "vue";

import type { Product } from "@/shared/model";

export const useAllStackInfo = (product: Product) => {
  return product.variants.reduce((sum, item) => sum + item.count, 0);
};

export const useColorStackInfo = (product: Product, color: string) => {
  return product.variants.filter((c) => c.hex === color).reduce((sum, item) => sum + item.count, 0);
};

export const groupedVariants = (props: Product) => {
  return computed(() =>
    Object.values(
      props.variants.reduce(
        (acc, variant) => {
          const key = variant.hex;

          if (!acc[key]) {
            acc[key] = {
              hex: variant.hex,
              colorName: variant.colorName,
              sizes: [],
            };
          }

          acc[key].sizes.push({
            size: variant.size,
            count: variant.count,
          });

          return acc;
        },
        {} as Record<
          string,
          {
            hex: string;
            colorName: string;
            sizes: { size: string; count: number }[];
          }
        >,
      ),
    ),
  );
};
