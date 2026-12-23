<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { productHelper } from "@/shared/lib";
import { addToCartVariants, useCartFormStore } from "@/entities/product-info";
import type { User } from "@/shared/model";
import type { ColorItem, Product, Size } from "@/shared/model";

const props = defineProps<{
  user: User;
  product: Product;
}>();

const emit = defineEmits<{
  addColor: [color: ColorItem, user: User, product: Product];
  addSize: [size: Size, user: User, product: Product];
}>();

const { t } = useI18n();
const store = useCartFormStore();
const { pureInfoColors, isAvailableSizes } = productHelper();
const { selectedColorClass, selectedSizesClass } = addToCartVariants();
</script>

<template>
  <div class="mt-3.5 flex flex-col gap-6 sm:gap-7">
    <div class="flex flex-col gap-3">
      <span class="font-medium text-[#6B6B6B]">{{ t("product.colors") }}</span>
      <div class="flex flex-wrap items-center gap-3 sm:gap-5">
        <button
          type="button"
          v-for="color in pureInfoColors(props.product)"
          :key="color.hex"
          :style="{ background: color.hex }"
          :title="color.hex"
          :class="selectedColorClass(color, props.product, props.user.role)"
          @click="emit('addColor', color, props.user, props.product)"
        ></button>
      </div>
    </div>
    <div class="flex flex-col gap-3">
      <span class="font-medium text-[#6B6B6B]">{{ t("product.sizes") }}</span>
      <div class="flex flex-wrap items-center gap-3 sm:gap-5">
        <button
          type="button"
          v-for="size in isAvailableSizes(props.product)"
          :key="size.name"
          :aria-label="t('aria.size')"
          :class="selectedSizesClass(size, props.product, props.user.role)"
          @click="emit('addSize', size, props.user, props.product)"
        >
          <img :src="size.url" alt="" loading="lazy" />
        </button>
      </div>
      <div class="flex flex-wrap items-center gap-1 text-xs text-red-600">
        <span v-if="store.errors.colors">{{ t(store.errors.colors) }}</span>
        <span v-if="store.errors.colors && store.errors.sizes">/</span>
        <span v-if="store.errors.sizes">{{ t(store.errors.sizes) }}</span>
      </div>
    </div>
  </div>
</template>
