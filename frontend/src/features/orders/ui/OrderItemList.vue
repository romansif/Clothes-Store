<script setup lang="ts">
import { useOrderItemsData } from "@/entities/order";
import { OrderItem } from "@/features/orders";
import type { OrderProps } from "@/entities/order";

const props = defineProps<{
  order: OrderProps;
}>();

const { orderItems } = useOrderItemsData(props.order.id);
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="flex flex-col lg:min-h-76">
    <OrderItem v-for="item in orderItems" :key="item.id" :order="props.order" :item="item" />
  </TransitionGroup>
</template>
