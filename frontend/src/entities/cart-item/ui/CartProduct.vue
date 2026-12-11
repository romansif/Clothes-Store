<template>
  <li :key="props.product.id" class="flex w-full items-start gap-3 sm:gap-5">
    <div class="flex min-w-0 flex-1 flex-col">
      <ProductPreview
          :user="props.user"
          :product="props.product"
          :array="props.cart"
          :favorite="props.favorite"
          :variant="'main&favorite&Cart'"
          @toggle-to-favorite="emit('toggleToFavorite', props.favorite, props.product)"
      />
      <span class="mt-2 text-sm text-[#A3A3A3] sm:text-lg">
      {{ props.product.material }} {{ props.product.category }}
    </span>
      <div class="flex items-start justify-between gap-3 text-sm font-medium sm:text-lg">
        <span class="min-w-0">{{ props.product.title }}</span>
        <span class="font-montserrat shrink-0 whitespace-nowrap">$ {{ props.product.price }}</span>
      </div>
    </div>
    <slot />
  </li>
</template>

<script setup lang="ts">
import { ProductPreview } from "@/shared/ui/product-card";
import type { CartItem, FavoriteItem, Product, User } from "@/shared/model";

const props = defineProps<{
  user: User | undefined;
  product: Product;
  cart: CartItem[];
  favorite: FavoriteItem[];
}>();

const emit = defineEmits<{
  toggleToFavorite: [favorite: FavoriteItem[], product: Product];
}>();
</script>
