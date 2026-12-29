import { computed } from "vue";
import { useRouter } from "vue-router";
import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { createProductSchema, moreCreateItemsSchema, useAuthStore, useProductFormStore, useProductStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const useCreateProduct = () => {
  const { openNotify } = useBaseModals();
  const queryClient = useQueryClient();
  const store = useProductStore();
  const form = useProductFormStore();
  const auth = useAuthStore();

  const router = useRouter();
  const userId = computed(() => auth.userId);

  const {
    mutate: createProduct,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["createProduct"],
    mutationFn: async () => {
      const result1 = createProductSchema.safeParse(form.productForm);
      const result2 = moreCreateItemsSchema.safeParse(form.moreItemForm);

      if (!result1.success) {
        applyZodErrors(result1.error, form.productErrors);
      }
      if (!result2.success) {
        applyZodErrors(result2.error, form.moreItemErrors);
      }
      if (!result1.success || !result2.success) {
        throw new Error("Ошибка валидации создания товара", { cause: result1.error });
      }

      const formData = new FormData();

      const productData = {
        userId: userId.value,
        title: form.productForm.title,
        collection: form.productForm.collections,
        category: form.productForm.category,
        material: form.productForm.material,
        gender: form.productForm.gender,
        sku: form.productForm.sku,
        price: form.productForm.price,
        description: form.productForm.description,
        sizes: form.moreItemForm.sizes,
        colors: form.moreItemForm.colors,
        variants: form.moreItemForm.variants,
        status: "Availability",
      };

      formData.append("product", JSON.stringify(productData));

      store.imageFiles.forEach((file) => {
        if (file) {
          formData.append("images", file);
        } else {
          openNotify({ variant: "create-product", state: "error" });
        }
      });

      return await handler("/products", {
        method: "POST",
        body: formData,
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "create-product", state: "success" });
      const id = userId.value;
      await router.push({ name: ROUTES.sellerProducts, params: { id } });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.products }),
        queryClient.invalidateQueries({ queryKey: queryKeys.myProducts }),
        queryClient.invalidateQueries({ queryKey: queryKeys.filteredProducts }),
      ]);

      form.reset();
    },

    onError: (err) => {
      applyErrors(err, form.productErrors);
      applyErrors(err, form.moreItemErrors);
    },
  });

  return {
    createProduct,
    isPending,
    isError,
  };
};
