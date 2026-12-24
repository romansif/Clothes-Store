<script setup lang="ts">
import { useUpdateCartItem } from "@/shared/api";
import type { CartItem } from "@/entities/cart-item";

const props = defineProps<{
  product: CartItem;
  cart: CartItem[];
}>();

const { updateCartItemQuantity } = useUpdateCartItem();
</script>

<template>
  <div class="flex flex-col border">
    <button
      type="button"
      @click="updateCartItemQuantity({ type: 'add', cartItem: props.product })"
      class="cursor-pointer border-b transition duration-400 hover:bg-gray-100"
    >
      +
    </button>
    <span class="border-b text-center font-montserrat text-sm">
      {{ props.product.quantity }}
    </span>
    <button
      type="button"
      @click="updateCartItemQuantity({ type: 'remove', cartItem: props.product })"
      class="cursor-pointer transition duration-400 hover:bg-gray-100"
    >
      -
    </button>
  </div>
</template>
