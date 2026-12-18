<template>
  <Loading v-if="isPending" />
  <form action="" @submit.prevent="createProduct()">
    <CreateImageUpload />
    <ProductBaseInfo />
    <CreateVariants />
    <div class="mt-4 mb-6 flex w-full justify-center">
      <UiButton type="submit" :name="t('product.createTitle')" variant="useProduct" />
    </div>
    <ImageUploads @change="onFilesSelected()" />
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCreateProduct } from "@/features/product-form";
import { productHelper } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { ProductBaseInfo } from "@/shared/ui/product-form";
import { CreateImageUpload, CreateVariants } from "@/features/product-form";
import { Loading } from "@/shared/ui/state";
import { ImageUploads } from "@/shared/ui/image-uploads";

const { t } = useI18n();
const { onFilesSelected } = productHelper();
const { createProduct, isPending } = useCreateProduct();
</script>
