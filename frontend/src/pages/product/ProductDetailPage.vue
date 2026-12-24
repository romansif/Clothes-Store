<script setup lang="ts">
import { useRoute } from "vue-router";
import { useProductData } from "@/features/product-info";
import { ProductReviews, useReviewDashboardStore } from "@/features/review-dashboard";
import { useUserData } from "@/shared/lib";
import { useCartData } from "@/entities/cart-item";
import { useFavoriteData } from "@/entities/favorite-item";
import { ProductInfo } from "@/features/product-info";
import { ErrorState } from "@/shared/ui/state";
import { AsideFilterReviews } from "@/features/review-dashboard";
import { ProductInfoSkeleton } from "@/entities/product-info";

const route = useRoute();
const store = useReviewDashboardStore();
const { cart } = useCartData();
const { user } = useUserData();
const { favorite } = useFavoriteData();
const { product, isLoading, isFetching, isError, refetch } = useProductData(route);
</script>

<template>
  <div class="mt-10 flex items-center justify-center">
    <main class="flex min-w-0 flex-1 flex-col gap-35 lg:max-w-300">
      <div class="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <ProductInfoSkeleton v-if="isLoading" />
        <ErrorState v-else-if="isError" variant="product" :loading="isFetching" @reload="refetch()" />
        <ProductInfo v-else-if="product" :user="user" :product="product" :cart="cart" :favorite="favorite" />
      </div>
      <ProductReviews />
    </main>
  </div>
  <Transition name="sidebar">
    <AsideFilterReviews v-if="store.reviewsFilter" />
  </Transition>
</template>
