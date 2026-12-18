<template>
  <img
    :src="product.checked ? check_square : square"
    alt=""
    @click="addToOrder({ product: props.product, orderItems: store.orderItems })"
    class="w-6 cursor-pointer transition duration-400 hover:scale-120 sm:w-7.5"
  />
</template>

<script setup lang="ts">
import { useAddToOrder } from "@/features/cart-item-action";
import { useOrderStore } from "@/shared/model";
import type { CartItem } from "@/shared/model";

import check_square from "@/assets/icons/squares/check-square.webp";
import square from "@/assets/icons/squares/square.webp";

const props = defineProps<{
  product: CartItem;
}>();

const store = useOrderStore();
const { addToOrder } = useAddToOrder();
</script>
