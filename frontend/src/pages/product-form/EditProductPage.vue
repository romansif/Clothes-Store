<template>
  <Loading v-if="isPending" />
  <form action="" @submit.prevent="editProductInfo(product)">
    <template v-if="product?.id">
      <EditImageUpload :product="product" />
      <ProductBaseInfo :product="product" />
      <EditVariants :product="product" />
    </template>
    <div class="mt-4 mb-6 flex w-full justify-center">
      <UiButton type="submit" :name="t('product.editTitle')" variant="useProduct" />
    </div>
    <ImageUploads @change="(e) => editProductImages({ product, event: e })" />
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useProductData } from "@/features/product-info";
import { useEditProductImages, useEditProductInfo } from "@/features/product-form";
import { UiButton } from "@/shared/ui/button";
import { ProductBaseInfo } from "@/shared/ui/product-form";
import { EditImageUpload, EditVariants } from "@/features/product-form";
import { Loading } from "@/shared/ui/state";
import { ImageUploads } from "@/shared/ui/image-uploads";

const route = useRoute();

const { t } = useI18n();
const { product } = useProductData(route);
const { editProductImages } = useEditProductImages();
const { editProductInfo, isPending } = useEditProductInfo();
</script>
