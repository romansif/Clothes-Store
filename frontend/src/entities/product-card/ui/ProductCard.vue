<script setup lang="ts">
import { PRODUCT_CARD_VARIANTS, ProductPreview } from "@/entities/product-card";
import type { Product } from "@/shared/model";
import type { User } from "@/shared/model";
import type { ProductCardVariant } from "@/entities/product-card";
import type { FavoriteItem } from "@/entities/favorite-item";

const props = defineProps<{
  user: User | undefined;
  product: Product;
  favorite: FavoriteItem[];
  variant: ProductCardVariant;
  priority?: boolean;
}>();

const emit = defineEmits<{
  toggleToFavorite: [favorite: FavoriteItem[], product: Product];
}>();
</script>

<template>
  <li :class="['flex flex-col', PRODUCT_CARD_VARIANTS[variant].root]">
    <ProductPreview
      :user="props.user"
      :product="props.product"
      :favorite="props.favorite"
      :variant="props.variant"
      :priority="props.priority"
      @toggle-to-favorite="emit('toggleToFavorite', props.favorite, props.product)"
    />
    <span class="mt-2 truncate text-sm text-[#6B6B6B] sm:text-lg"> {{ props.product.material }} {{ props.product.category }} </span>
    <div class="flex items-center justify-between gap-2 text-sm font-medium sm:text-lg">
      <span class="min-w-0 truncate">{{ props.product.title }}</span>
      <span class="shrink-0 font-montserrat whitespace-nowrap">$ {{ props.product.price }}</span>
    </div>
  </li>
</template>
