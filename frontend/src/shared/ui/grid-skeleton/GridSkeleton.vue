<script setup lang="ts">
import { SKELETON_GRID_VARIANTS } from "@/shared/ui/grid-skeleton/index";
import { ProductCardSkeleton, type ProductCardVariant } from "@/shared/ui/product-card";

const props = defineProps<{
  variant: ProductCardVariant;
}>();
</script>

<template>
  <ul :class="SKELETON_GRID_VARIANTS[props.variant]">
    <ProductCardSkeleton v-for="i in 12" :key="i" :variant="props.variant" />
  </ul>
</template>
