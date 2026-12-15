<template>
  <TransitionGroup
    name="list"
    tag="ul"
    class="no-scrollbar mt-6 flex flex-col gap-6 sm:mt-10 sm:gap-8 lg:max-h-77.5 lg:overflow-y-auto"
  >
    <CheckoutOrderItem
      v-for="product in props.orderItems"
      :key="product.id"
      :product="product"
      :checkout-items="checkoutItems"
    />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { CheckoutOrderItem } from "@/entities/checkout-order-item";
import { useCheckoutItems } from "@/shared/lib";
import type { CartItem } from "@/shared/model";

const props = defineProps<{
  orderItems: CartItem[];
}>();

const { checkoutItems } = useCheckoutItems();
</script>
