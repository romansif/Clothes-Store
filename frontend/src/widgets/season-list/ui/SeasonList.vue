<script setup lang="ts">
import { vHorizontalScroll } from "@/shared/lib";
import { useFavoriteData } from "@/entities/favorite-item";
import { useToggleFavorite } from "@/shared/api";
import { ProductCard } from "@/entities/product-card";
import type { ProductCardVariant } from "@/entities/product-card";
import type { Product } from "@/shared/model";
import type { User } from "@/shared/model";

const props = defineProps<{
  user: User | undefined;
  array: Product[];
  variant: ProductCardVariant;
}>();

const { favorite } = useFavoriteData();
const { toggleFavorite } = useToggleFavorite();
</script>

<template>
  <TransitionGroup
    name="page"
    tag="ul"
    v-horizontal-scroll
    class="no-scrollbar mt-5 flex w-full gap-16.5 overflow-x-auto pt-5 whitespace-nowrap"
  >
    <ProductCard
      v-for="(product, index) in props.array"
      :key="product.id"
      :user="props.user"
      :product="product"
      :array="array"
      :favorite="favorite"
      :variant="props.variant"
      :priority="index < 4"
      @toggle-to-favorite="toggleFavorite({ favorite, product })"
    />
  </TransitionGroup>
</template>
