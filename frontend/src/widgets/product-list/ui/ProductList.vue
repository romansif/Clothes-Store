<script setup lang="ts">
import { useProductListData } from "@/shared/lib";
import { useFavoriteData } from "@/entities/favorite-item";
import { useToggleFavorite } from "@/shared/api";
import { ProductCard } from "@/entities/product-card";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/entities/grid-skeleton";
import { type User } from "@/shared/model";

const { favorite } = useFavoriteData();
const { toggleFavorite } = useToggleFavorite();
const { filteredProducts, isLoading, isFetching, isError, refetch } = useProductListData();

const props = defineProps<{
  user: User | undefined;
}>();
</script>

<template>
  <Transition name="view" mode="out-in">
    <GridSkeleton v-if="isLoading" variant="main" />
    <ErrorState v-else-if="isError" variant="products" :loading="isFetching" @reload="refetch()" />
    <TransitionGroup
      name="page"
      tag="ul"
      v-else-if="filteredProducts.length"
      class="no-scrollbar mt-5 grid max-h-132.5 w-full grid-cols-2 gap-5 overflow-y-auto font-montserrat sm:max-h-197.5 sm:grid-cols-2 sm:gap-8 md:max-h-200 md:gap-10 lg:grid-cols-3 xl:mt-0 xl:max-h-116 xl:max-[1440px]:grid-cols-4"
    >
      <ProductCard
        v-for="(product, index) in filteredProducts"
        :key="product.id"
        :user="props.user"
        :product="product"
        :array="filteredProducts"
        :favorite="favorite"
        variant="main"
        :priority="index < 2"
        @toggle-to-favorite="toggleFavorite({ favorite, product })"
      />
    </TransitionGroup>
    <EmptyState v-else variant="products" :loading="isFetching" @reload="refetch()" />
  </Transition>
</template>
