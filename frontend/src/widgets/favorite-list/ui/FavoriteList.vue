<script setup lang="ts">
import { useFavoriteData } from "@/entities/favorite-item";
import { useToggleFavorite } from "@/shared/api";
import { ProductCard } from "@/entities/product-card";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/entities/grid-skeleton";
import type { User } from "@/shared/model";

const { toggleFavorite } = useToggleFavorite();
const { favorite, isLoading, isFetching, isError, refetch } = useFavoriteData();

const props = defineProps<{
  user: User | undefined;
}>();
</script>

<template>
  <Transition name="view" mode="out-in">
    <GridSkeleton v-if="isLoading" variant="favorite" />
    <ErrorState v-else-if="isError" variant="favorite" :loading="isFetching" @reload="refetch()" />
    <TransitionGroup
      name="list"
      tag="ul"
      v-else-if="favorite.length"
      class="no-scrollbar grid h-145 gap-x-6 gap-y-10 overflow-y-auto sm:h-145 sm:grid-cols-2 sm:gap-5 md:grid md:w-full md:grid-cols-2 md:gap-x-30 md:gap-y-15 lg:h-142.5 lg:grid-cols-3 lg:gap-15 xl:h-125 xl:w-full xl:grid-cols-3 xl:gap-x-30"
    >
      <ProductCard
        v-for="(product, index) in favorite"
        :key="product.id"
        :user="props.user"
        :product="product"
        :array="favorite"
        :favorite="favorite"
        variant="favorite"
        :priority="index < 3"
        @toggle-to-favorite="toggleFavorite({ favorite, product })"
      />
    </TransitionGroup>
    <EmptyState v-else variant="favorite" :loading="isFetching" @reload="refetch()" />
  </Transition>
</template>
