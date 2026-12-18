<template>
  <Loading v-if="isPending" />
  <form action="" @submit.prevent="createProduct()">
    <CreateImageUpload />
    <ProductBaseInfo />
    <CreateVariants />
    <div class="mt-4 mb-6 flex w-full justify-center">
      <UiButton type="submit" :name="t('product.createTitle')" variant="useProduct" />
    </div>
    <input
      type="file"
      @change="onFilesSelected"
      class="hidden"
      :ref="
        (el) => {
          store.fileInput = el as HTMLInputElement;
        }
      "
      multiple
      accept="image/*"
    />
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCreateProduct } from "@/features/product-form";
import { productHelper } from "@/shared/lib";
import { useProductStore } from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { ProductBaseInfo } from "@/shared/ui/product-form";
import { CreateImageUpload, CreateVariants } from "@/features/product-form";
import { Loading } from "@/shared/ui/state";

const { t } = useI18n();
const store = useProductStore()
const { onFilesSelected } = productHelper();
const { createProduct, isPending } = useCreateProduct();
</script>
