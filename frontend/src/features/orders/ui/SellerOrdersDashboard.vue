<template>
  <main class="flex w-full items-center justify-center">
    <ul
      v-if="isLoading"
      class="grid w-full grid-cols-1 gap-x-5 gap-y-5 pb-5 md:grid-cols-2 md:gap-x-8 md:gap-y-8 xl:grid-cols-3 xl:gap-x-10 xl:gap-y-10"
    >
      <SellerOrderSkeleton v-for="i in 6" :key="i" />
    </ul>
    <ErrorState v-else-if="isError" variant="seller-orders" :loading="isFetching" @reload="refetch" />
    <SellerOrderList v-else-if="sellerItems.length" :seller-items="sellerItems" />
    <EmptyState v-else variant="seller-orders" :loading="isFetching" @reload="refetch" />
    <Pagination :total-pages="totalPages" class="fixed inset-x-0 bottom-0 bg-white/90 px-4 py-3" />
  </main>
</template>

<script setup lang="ts">
import { useSellerOrderData } from "@/features/orders";
import { SellerOrderList } from "@/features/orders";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { Pagination } from "@/shared/ui/pagination";
import { SellerOrderSkeleton } from "@/entities/seller-order";

const { sellerItems, totalPages, isLoading, isError, isFetching, refetch } = useSellerOrderData();
</script>
