<script setup lang="ts">
import { useSellerData } from "@/widgets/seller-list";
import { useFavoriteData } from "@/entities/favorite-item";
import { useMyProductItemStore } from "@/entities/seller-item";
import { SellerItem, StackInfoModal } from "@/entities/seller-item";
import { DeleteSellerProduct } from "@/features/delete-seller-product";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/entities/grid-skeleton";
import type { User } from "@/shared/model";

const props = defineProps<{
  user: User | undefined;
}>();

const store = useMyProductItemStore();
const { favorite } = useFavoriteData();
const { myProducts, isLoading, isFetching, isError, refetch } = useSellerData();
</script>

<template>
  <Transition name="view" mode="out-in">
    <GridSkeleton v-if="isLoading" variant="myProduct" />
    <ErrorState v-else-if="isError" variant="seller-products" :loading="isFetching" @reload="refetch()" />
    <TransitionGroup
      name="page"
      tag="ul"
      v-else-if="myProducts.length"
      class="flex w-full flex-col items-center gap-12 px-4 font-montserrat sm:gap-16 sm:px-0 lg:gap-20"
    >
      <SellerItem
        v-for="(product, index) in myProducts"
        :key="product.id"
        :user="props.user"
        :product="product"
        :myProducts="myProducts"
        :favorite="favorite"
        :index="index"
      >
        <DeleteSellerProduct :product="product" />
      </SellerItem>
    </TransitionGroup>
    <EmptyState v-else variant="seller-products" :loading="isFetching" @reload="refetch()" />
  </Transition>
  <Transition name="modal">
    <StackInfoModal v-if="store.stackInfo" :product="store.stackInfoProduct" />
  </Transition>
</template>
