<script setup lang="ts">
import { useToggleFavorite } from "@/shared/api";
import { useYearProductData } from "@/widgets/home";
import { useFavoriteData } from "@/entities/favorite-item";
import { vHorizontalScroll } from "@/shared/lib";
import { ProductCard } from "@/entities/product-card";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/entities/grid-skeleton";
import { useActiveFilterStore, type User } from "@/shared/model";

const store = useActiveFilterStore();
const { favorite } = useFavoriteData();
const { toggleFavorite } = useToggleFavorite();
const { yearProducts, isLoading, isFetching, isError, refetch } = useYearProductData(store.activeFilter.type, store.activeFilter.value);

const props = defineProps<{
  user: User | undefined;
}>();
</script>

<template>
  <Transition name="view" mode="out-in">
    <GridSkeleton v-if="isLoading" variant="year" />
    <ErrorState v-else-if="isError" variant="year-list" :loading="isFetching" @reload="refetch()" />
    <TransitionGroup
      name="page"
      tag="ul"
      v-else-if="yearProducts.length"
      v-horizontal-scroll
      class="no-scrollbar mt-10 flex gap-10 overflow-x-auto whitespace-nowrap xl:gap-40"
    >
      <ProductCard
        v-for="(product, index) in yearProducts"
        :key="product.id"
        :user="props.user"
        :product="product"
        :array="yearProducts"
        :favorite="favorite"
        variant="year"
        :priority="index < 4"
        @toggle-to-favorite="toggleFavorite({ favorite, product })"
      />
    </TransitionGroup>
    <EmptyState v-else variant="year-list" :loading="isFetching" @reload="refetch()" />
  </Transition>
</template>
