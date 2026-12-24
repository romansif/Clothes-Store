<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useProductData } from "@/features/product-info";
import { useEditProductInfo } from "@/features/product-form";
import { UiButton } from "@/shared/ui/button";
import { ProductBaseInfo } from "@/entities/product-form";
import { EditImageUpload, EditVariants } from "@/features/product-form";
import { Loading } from "@/shared/ui/state";

const route = useRoute();

const { t } = useI18n();
const { product } = useProductData(route);
const { editProductInfo, isPending } = useEditProductInfo();
</script>

<template>
  <Loading v-if="isPending" />
  <form action="" @submit.prevent="editProductInfo(product)">
    <template v-if="product?.id">
      <EditImageUpload :product="product" />
      <ProductBaseInfo :product="product" />
      <EditVariants :product="product" />
    </template>
    <div class="mt-4 mb-6 flex w-full justify-center">
      <UiButton
        type="submit"
        :name="t('product.editTitle')"
        tone="wine"
        class="px-10 py-5 text-center text-sm tracking-wider uppercase shadow-md"
      />
    </div>
  </form>
</template>
