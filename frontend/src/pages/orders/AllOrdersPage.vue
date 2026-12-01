<template>
  <OrdersDashboard
    :orders="orders"
    :is-loading="isLoading"
    :is-fetching="isFetching"
    :is-error="isError"
    @refetch="refetch"
  />
</template>

<script setup lang="ts">
import { useOrderData } from "@/shared/lib";
import { OrdersDashboard } from "@/features/orders";

const { orders, isLoading, isFetching, isError, refetch } = useOrderData();
</script>
