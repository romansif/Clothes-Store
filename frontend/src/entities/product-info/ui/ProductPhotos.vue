<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { productHelper } from "@/shared/lib";
import type { Product } from "@/shared/model";

const props = defineProps<{
  product: Product;
}>();

const { t } = useI18n();
const { changeImg, productInfoPreview, angelCards } = productHelper();
</script>

<template>
  <div class="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8 lg:flex-col lg:gap-12 xl:flex-row">
    <img :src="productInfoPreview(props.product)" alt="" loading="lazy" class="w-full object-cover md:w-97" />
    <div
      class="no-scrollbar flex max-w-full gap-3 overflow-x-auto p-1 sm:flex-col sm:gap-4 sm:overflow-visible sm:p-0 lg:flex-row xl:flex-col xl:gap-6"
    >
      <button
        type="button"
        v-for="(img, index) in angelCards(props.product)"
        :key="img"
        :aria-label="t('aria.openPhoto')"
        class="h-16 w-14 shrink-0 cursor-pointer object-cover opacity-75 transition duration-400 hover:scale-105 hover:opacity-100 sm:h-26 sm:w-24 md:h-26 md:w-24 lg:h-22 lg:w-20"
        @click="changeImg(props.product, index)"
      >
        <img :src="img" alt="" loading="lazy" />
      </button>
    </div>
  </div>
</template>
