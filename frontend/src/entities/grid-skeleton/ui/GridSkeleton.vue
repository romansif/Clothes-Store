<script setup lang="ts">
import { SKELETON_GRID_VARIANTS } from "@/entities/grid-skeleton";
import { ProductCardSkeleton, type ProductCardVariant } from "@/entities/product-card";

const props = defineProps<{
  variant: ProductCardVariant;
}>();
</script>

<template>
  <ul :class="SKELETON_GRID_VARIANTS[props.variant]">
    <ProductCardSkeleton v-for="i in 12" :key="i" :variant="props.variant" />
  </ul>
</template>
