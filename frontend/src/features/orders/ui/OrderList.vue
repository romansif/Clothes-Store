<script setup lang="ts">
import { Order } from "@/features/orders";
import type { OrderProps } from "@/entities/order";

const props = defineProps<{
  orders: OrderProps[];
}>();
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="flex flex-col gap-4 pb-4 sm:gap-6">
    <Order v-for="order in orders" :key="order.id" :order="order" :orders="props.orders" />
  </TransitionGroup>
</template>
