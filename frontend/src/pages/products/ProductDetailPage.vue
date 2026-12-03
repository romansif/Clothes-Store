<template>
  <div :class="['flex items-center justify-center', isBuyer ? 'mt-6 sm:mt-10' : 'mt-10 sm:mt-25']">
    <main class="flex w-full flex-col gap-16 sm:gap-24 lg:mt-0 lg:w-300 lg:max-w-full lg:gap-35">
      <div class="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <Loader v-if="isLoading" variant="product" />
        <ErrorState v-else-if="isError" variant="product" :loading="isFetching" @reload="refetch()" />
        <ProductInfo v-else-if="product" :user="user" :product="product" :cart="cart" :favorite="favorite" />
      </div>
      <ProductReviews />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useProductData } from "@/features/product-info";
import { useCartData, useFavoriteData, useUserData } from "@/shared/lib";
import { ProductInfo } from "@/features/product-info";
import { ProductReviews } from "@/features/review-dashboard";
import { ErrorState, Loader } from "@/shared/ui/state";

const route = useRoute();

const { cart } = useCartData();
const { user } = useUserData();
const { favorite } = useFavoriteData();
const { product, isLoading, isFetching, isError, refetch } = useProductData(route);

const isBuyer = computed(() => {
  if (!user.value) return;
  return user.value.role === "Buyer";
});
</script>
