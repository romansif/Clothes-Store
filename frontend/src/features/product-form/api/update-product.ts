import { computed } from "vue";
import { useRouter } from "vue-router";
import { useMutation, useQueryClient } from "@tanstack/vue-query";
import namer from "color-namer";

import type { EditColorsPayload, EditImagesPayload, EditQuantityPayload } from "@/features/product-form";
import { handler, queryKeys } from "@/shared/api";
import { useAuthStore, useProductFormStore, useProductStore } from "@/shared/model";
import type { Product } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const useEditProductImages = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useProductStore();

  const {
    mutate: editProductImages,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editProductImages"],
    mutationFn: async ({ product, event }: EditImagesPayload) => {
      if (!product) {
        throw new Error("Товар не найден");
      }

      const target = event.target as HTMLInputElement;
      const file = target.files?.[0];
      if (!file || store.currentIndex === null) {
        return;
      }

      const formData = new FormData();
      formData.append(`images`, file);

      return await handler(`/products/${product.id}/${store.currentIndex}/images`, {
        method: "PATCH",
        body: formData,
      });
    },

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.products }),
        queryClient.invalidateQueries({ queryKey: queryKeys.myProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.filteredProducts }),
      ]);
    },

    onError: async () => {
      await openNotify({ variant: "edit-product", state: "error" });
    },
  });

  return {
    editProductImages,
    isPending,
    isError,
  };
};

export const useEditProductInfo = () => {
  const { openNotify } = useBaseModals();
  const form = useProductFormStore();
  const auth = useAuthStore();

  const router = useRouter();
  const userId = computed(() => auth.userId);

  const {
    mutate: editProductInfo,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editProductInfo"],
    mutationFn: async (product: Product | null) => {
      if (!product) {
        throw new Error("Товар не найден");
      }

      return await handler(`/products/${product.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          collections: form.productForm.collections,
          title: form.productForm.title,
          category: form.productForm.category,
          material: form.productForm.material,
          gender: form.productForm.gender,
          price: form.productForm.price,
          description: form.productForm.description,
        }),
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "edit-product", state: "success" });
      const id = userId.value;
      await router.push({ name: ROUTES.sellerProducts, params: { id } });
    },

    onError: async (err) => {
      await openNotify({ variant: "edit-product", state: "error" });

      throw new Error(`Ошибка при изменении информации о товаре`, { cause: err });
    },
  });

  return {
    editProductInfo,
    isPending,
    isError,
  };
};

export const useEditProductQuantity = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();

  const {
    mutate: editProductQuantity,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editProductQuantity"],
    mutationFn: async ({ product, color, size, count }: EditQuantityPayload) => {
      if (!product || !color || !size || count === "" || count === null) {
        await openNotify({ variant: "edit-product", state: "error" });
        return;
      }

      const variant = product?.variants.find((v) => v.hex === color.hex && v.size === size);
      if (!variant) {
        await openNotify({ variant: "edit-product", state: "error" });
        return;
      }

      variant.count = Number(count);

      return await handler(`/products/${product?.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          variants: product?.variants,
        }),
      });
    },

    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.products }),
        queryClient.invalidateQueries({ queryKey: queryKeys.myProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.filteredProducts }),
      ]),

    onError: async (err) => {
      await openNotify({ variant: "edit-product", state: "error" });

      throw new Error(`Failed to edit the variants product cover:`, { cause: err });
    },
  });

  return {
    editProductQuantity,
    isPending,
    isError,
  };
};

export const useEditProductColors = () => {
  const { openNotify } = useBaseModals();

  const {
    mutate: editProductColors,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["editProductColors"],
    mutationFn: async ({ product, index, eventOrColor }: EditColorsPayload) => {
      if (!product) {
        return null;
      }

      if (typeof eventOrColor === "object" && eventOrColor !== null && "target" in eventOrColor) {
        let hexColor = "";

        const target = eventOrColor.target as HTMLInputElement;
        hexColor = target?.value || "";

        const names = namer(hexColor);
        const colorName = names.ntc[0].name;

        product.colors[index] = {
          ...product?.colors[index],
          hex: hexColor,
          colorName: colorName,
        };

        return await handler(`/products/${product?.id}`, {
          method: "PATCH",
          body: JSON.stringify({
            colors: product?.colors,
          }),
        });
      }
    },

    onError: async (err) => {
      await openNotify({ variant: "edit-product", state: "error" });

      throw new Error(`Failed to edit the colors product cover:`, { cause: err });
    },
  });

  return {
    editProductColors,
    isPending,
    isError,
  };
};
