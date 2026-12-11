<template>
  <div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center sm:gap-8 lg:gap-12">
    <img
        :src="productInfoPreview(props.product)"
        alt=""
        class="w-full object-cover md:w-97"
    />
    <div class="no-scrollbar flex max-w-full gap-3 overflow-x-auto p-1 sm:flex-col sm:gap-4 sm:overflow-visible sm:p-0">
      <img
          v-for="(img, index) in angelCards(props.product)"
          :key="index"
          :src="img"
          alt=""
          class="h-22 w-18 shrink-0 cursor-pointer object-cover opacity-70 transition duration-400
          hover:scale-110 hover:opacity-100"
          @click="changeImg(props.product, index)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { productHelper } from "@/shared/lib";
import type { Product } from "@/shared/model";

const props = defineProps<{
  product: Product;
}>();

const { changeImg, productInfoPreview, angelCards } = productHelper();
</script>
