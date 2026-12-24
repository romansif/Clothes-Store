<script setup lang="ts">
import { useWeekProductData } from "@/widgets/home";
import { useFavoriteData } from "@/entities/favorite-item";
import { useToggleFavorite } from "@/shared/api";
import { vHorizontalScroll } from "@/shared/lib";
import { ProductCard } from "@/entities/product-card";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/entities/grid-skeleton";
import type { User } from "@/shared/model";

const { favorite } = useFavoriteData();
const { toggleFavorite } = useToggleFavorite();
const { weekProducts, isLoading, isFetching, isError, refetch } = useWeekProductData("ALL", "ALL");

const props = defineProps<{
  user: User | undefined;
}>();
</script>

<template>
  <Transition name="view" mode="out-in">
    <GridSkeleton v-if="isLoading" variant="week" />
    <ErrorState v-else-if="isError" variant="week-list" :loading="isFetching" @reload="refetch()" />
    <TransitionGroup
      name="list"
      tag="ul"
      v-else-if="weekProducts.length"
      v-horizontal-scroll
      class="no-scrollbar flex gap-10 overflow-x-auto pt-6 whitespace-nowrap xl:gap-22.5"
    >
      <ProductCard
        v-for="(product, index) in weekProducts"
        :key="product.id"
        :user="props.user"
        :product="product"
        :array="weekProducts"
        :favorite="favorite"
        variant="week"
        :priority="index < 4"
        @toggle-to-favorite="toggleFavorite({ favorite, product })"
      />
    </TransitionGroup>
    <EmptyState v-else variant="week-list" :loading="isFetching" @reload="refetch()" />
  </Transition>
</template>
