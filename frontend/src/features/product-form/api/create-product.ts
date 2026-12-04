import { useRouter } from "vue-router";
import { useMutation, useQueryClient } from "@tanstack/vue-query";

import { clearProductForm } from "@/shared/lib";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors, imageFiles } from "@/shared/lib";
import { useBaseModals } from "@/shared/ui/notification";
import {
  createProductForm, createProductFormErrorMessages,
  createProductSchema, moreCreateItemForm,
  moreCreateItemFormErrorMessages, moreCreateItemsSchema
} from "@/shared/model";

const { openNotify } = useBaseModals();

export const useCreateProduct = () => {
  const router = useRouter();

  const queryClient = useQueryClient();
  const userId = localStorage.getItem("userId");

  const {
    mutate: createProduct,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["createProduct"],
    mutationFn: async () => {
      const result1 = createProductSchema.safeParse(createProductForm.value);
      const result2 = moreCreateItemsSchema.safeParse(moreCreateItemForm);

      if (!result1.success) {
        applyZodErrors(result1.error, createProductFormErrorMessages);
      }
      if (!result2.success) {
        applyZodErrors(result2.error, moreCreateItemFormErrorMessages);
      }
      if (!result1.success || !result2.success) {
        throw new Error("Ошибка валидации создания товара", { cause: result1.error });
      }

      const formData = new FormData();

      const productData = {
        userId: userId,
        title: createProductForm.value.title,
        collection: createProductForm.value.collections,
        category: createProductForm.value.category,
        material: createProductForm.value.material,
        gender: createProductForm.value.gender,
        sku: createProductForm.value.sku,
        price: createProductForm.value.price,
        description: createProductForm.value.description,
        sizes: moreCreateItemForm.sizes,
        colors: moreCreateItemForm.colors,
        variants: moreCreateItemForm.variants,
        status: "Availability",
      };

      formData.append("product", JSON.stringify(productData));

      imageFiles.value.forEach((file) => {
        if (file) {
          formData.append("images", file);
        } else {
          console.log("Фото товара не добавлено");
        }
      });

      return await handler("/products", {
        method: "POST",
        body: formData,
      });
    },

    onSuccess: async () => {
      await openNotify({ variant: "create-product", state: "success" });
      await router.push({ path: `/my/products/${userId}` });

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["products"] }),
        queryClient.invalidateQueries({ queryKey: ["myProducts"] }),
        queryClient.invalidateQueries({ queryKey: ["filteredProducts"] }),
      ]);

      clearProductForm();
    },

    onError: (err) => {
      applyErrors(err, createProductFormErrorMessages);
      applyErrors(err, moreCreateItemFormErrorMessages);
    },
  });

  return {
    createProduct,
    isPending,
    isError,
  };
};
