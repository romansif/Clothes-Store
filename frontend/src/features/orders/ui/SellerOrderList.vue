<script setup lang="ts">
import { useUpdateOrderStatus } from "@/features/orders";
import { SellerOrderItem } from "@/features/orders";
import type { SellerOrderProps } from "@/entities/order";

const props = defineProps<{
  sellerItems: SellerOrderProps[];
}>();

const { updateOrderStatus, isPending } = useUpdateOrderStatus();
</script>

<template>
  <TransitionGroup
    name="list"
    tag="ul"
    class="grid w-full grid-cols-1 gap-x-5 gap-y-5 pb-5 md:grid-cols-2 md:gap-x-8 md:gap-y-8 xl:grid-cols-3 xl:gap-x-10 xl:gap-y-10"
  >
    <SellerOrderItem
      v-for="sellerItem in sellerItems"
      :key="sellerItem.id"
      :seller-item="sellerItem"
      :isPending="isPending"
      @update-order-status="updateOrderStatus"
    />
  </TransitionGroup>
</template>
