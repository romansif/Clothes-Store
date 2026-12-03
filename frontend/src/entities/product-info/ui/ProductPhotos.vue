<template>
  <div class="flex flex-col-reverse gap-4 sm:flex-row sm:gap-10 lg:gap-20">
    <div class="flex w-full flex-col items-center gap-3 sm:w-97">
      <img :src="productInfoPreview(props.product)" alt="" class="w-full max-w-97" />
    </div>
    <div class="flex flex-row justify-start gap-3 overflow-x-auto sm:flex-col sm:justify-between sm:gap-0">
      <div v-for="(img, index) in angelCards(props.product)" :key="index" class="h-22 w-18 shrink-0">
        <img
          :src="img"
          alt=""
          class="h-22 w-18 cursor-pointer opacity-70 transition duration-400 hover:scale-110"
          @click="changeImg(props.product, index)"
        />
      </div>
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
