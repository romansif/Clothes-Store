<script setup lang="ts">
import { ProductPreview } from "@/entities/product-card";
import type { Product, User } from "@/shared/model";
import type { FavoriteItem } from "@/entities/favorite-item";

const props = defineProps<{
  user: User | undefined;
  product: Product;
  favorite: FavoriteItem[];
  index: number;
}>();

const emit = defineEmits<{
  toggleToFavorite: [favorite: FavoriteItem[], product: Product];
}>();
</script>

<template>
  <li class="flex w-full items-start gap-3 sm:gap-5">
    <div class="flex min-w-0 flex-1 flex-col">
      <ProductPreview
        :user="props.user"
        :product="props.product"
        :favorite="props.favorite"
        variant="cart"
        :priority="index < 2"
        @toggle-to-favorite="emit('toggleToFavorite', props.favorite, props.product)"
      />
      <span class="mt-2 text-sm text-[#6B6B6B] sm:text-lg"> {{ props.product.material }} {{ props.product.category }} </span>
      <div class="flex items-start justify-between gap-3 text-sm font-medium sm:text-lg">
        <span class="min-w-0">{{ props.product.title }}</span>
        <span class="shrink-0 font-montserrat whitespace-nowrap">$ {{ props.product.price }}</span>
      </div>
    </div>
    <slot />
  </li>
</template>
