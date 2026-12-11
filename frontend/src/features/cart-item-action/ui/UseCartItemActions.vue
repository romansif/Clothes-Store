<template>
  <div class="flex flex-col sm:gap-15">
    <div class="flex flex-col gap-2 sm:gap-4">
      <DeleteCartItemButton :product="props.product" />
      <AddToOrder :product="props.product" :cart="props.cart" />
    </div>
    <div class="flex flex-col gap-4 sm:gap-4">
      <img :src="sizeUrl(props.product.sizes)" :class="[sizeClass(props.product.sizes)]" alt="" />
      <div
        class="h-6 w-6 sm:h-7.5 sm:w-7.5"
        :title="pureColors(props.product.id, props.cart)?.hex"
        :style="{ background: props.product.color.hex || 'transparent' }"
      ></div>
      <UpdateQuantityItem :product="props.product" :cart="props.cart" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { productHelper } from "@/shared/lib";
import { sizeClass, sizeUrl } from "@/entities/cart-item";
import { AddToOrder, DeleteCartItemButton, UpdateQuantityItem } from "@/features/cart-item-action";
import type { CartItem } from "@/shared/model";

const props = defineProps<{
  product: CartItem;
  cart: CartItem[];
}>();

const { pureColors } = productHelper();
</script>
