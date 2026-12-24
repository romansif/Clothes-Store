<script setup lang="ts">
import { useOrderData } from "@/entities/order";
import { OrdersDashboard } from "@/features/orders";

const { orders, isLoading, isFetching, isError, refetch } = useOrderData();
</script>

<template>
  <OrdersDashboard :orders="orders" :is-loading="isLoading" :is-fetching="isFetching" :is-error="isError" @refetch="refetch" />
</template>
