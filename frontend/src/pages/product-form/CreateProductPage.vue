<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCreateProduct } from "@/features/product-form";
import { UiButton } from "@/shared/ui/button";
import { ProductBaseInfo } from "@/entities/product-form";
import { CreateImageUpload, CreateVariants } from "@/features/product-form";
import { Loading } from "@/shared/ui/state";

const { t } = useI18n();
const { createProduct, isPending } = useCreateProduct();
</script>

<template>
  <Loading v-if="isPending" />
  <form action="" @submit.prevent="createProduct()">
    <CreateImageUpload />
    <ProductBaseInfo />
    <CreateVariants />
    <div class="mt-4 mb-6 flex w-full justify-center">
      <UiButton
        type="submit"
        :name="t('product.createTitle')"
        tone="wine"
        class="px-10 py-5 text-center text-sm tracking-wider uppercase shadow-md"
      />
    </div>
  </form>
</template>
