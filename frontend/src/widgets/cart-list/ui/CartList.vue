<script setup lang="ts">
import { useCartData } from "@/entities/cart-item";
import { useToggleFavorite } from "@/shared/api";
import { useFavoriteData } from "@/entities/favorite-item";
import { CartProduct } from "@/entities/cart-item";
import { UseCartItemActions } from "@/features/cart-item-action";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/entities/grid-skeleton";
import type { User } from "@/shared/model";

const { favorite } = useFavoriteData();
const { toggleFavorite } = useToggleFavorite();
const { cart, isLoading, isFetching, refetch, isError } = useCartData();

const props = defineProps<{
  user: User | undefined;
}>();
</script>

<template>
  <GridSkeleton v-if="isLoading" variant="cart" />
  <ErrorState v-else-if="isError" variant="cart" :loading="isFetching" @reload="refetch()" />
  <TransitionGroup
    name="list"
    tag="ul"
    v-else-if="cart.length"
    class="no-scrollbar grid w-full grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-10 xl:max-h-117.5 xl:max-w-210 xl:grid-cols-2 xl:gap-x-20 xl:overflow-y-auto"
  >
    <CartProduct
      v-for="(product, index) in cart"
      :key="product.id"
      :user="props.user"
      :product="product"
      :cart="cart"
      :favorite="favorite"
      :index="index"
      @toggle-to-favorite="toggleFavorite({ favorite, product })"
    >
      <UseCartItemActions :product="product" :cart="cart" />
    </CartProduct>
  </TransitionGroup>
  <EmptyState v-else variant="cart" :loading="isFetching" @reload="refetch()" />
</template>
