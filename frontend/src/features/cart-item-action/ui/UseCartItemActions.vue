<script setup lang="ts">
import { productHelper } from "@/shared/lib";
import { sizeClass, sizeUrl } from "@/entities/cart-item";
import { AddToOrder, DeleteCartItemButton, UpdateQuantityItem } from "@/features/cart-item-action";
import type { CartItem } from "@/entities/cart-item";

const props = defineProps<{
  product: CartItem;
  cart: CartItem[];
}>();

const { firstColor } = productHelper();
</script>

<template>
  <div class="flex flex-col md:gap-15">
    <div class="flex flex-col gap-2 md:gap-4">
      <DeleteCartItemButton :product="props.product" />
      <AddToOrder :product="props.product" :cart="props.cart" />
    </div>
    <div class="flex flex-col gap-4 md:gap-4">
      <img :src="sizeUrl(props.product.sizes)" alt="" loading="lazy" :class="[sizeClass(props.product.sizes)]" />
      <div
        class="h-6 w-6 md:h-7.5 md:w-7.5"
        :title="firstColor(props.product.id, props.cart)?.hex"
        :style="{ background: props.product.color.hex || 'transparent' }"
      ></div>
      <UpdateQuantityItem :product="props.product" :cart="props.cart" />
    </div>
  </div>
</template>
