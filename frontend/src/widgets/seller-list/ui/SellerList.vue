<template>
  <Transition name="view" mode="out-in">
    <GridSkeleton v-if="isLoading" variant="myProduct" />
    <ErrorState v-else-if="isError" variant="my-products" :loading="isFetching" @reload="refetch()" />
    <TransitionGroup
      name="page"
      tag="ul"
      v-else-if="myProducts.length"
      class="font-montserrat flex w-full flex-col items-center gap-12 px-4 sm:gap-16 sm:px-0 lg:gap-20"
    >
      <MyProductItem
        v-for="product in myProducts"
        :key="product.id"
        :user="props.user"
        :product="product"
        :myProducts="myProducts"
        :favorite="favorite"
      >
        <DeleteMyProductButton :product="product" />
      </MyProductItem>
    </TransitionGroup>
    <EmptyState v-else variant="my-products" :loading="isFetching" @reload="refetch()" />
  </Transition>
  <Transition name="modal">
    <StackInfoModal v-if="store.stackInfo" :product="store.stackInfoProduct" />
  </Transition>
</template>

<script setup lang="ts">
import { useSellerData } from "@/widgets/seller-list";
import { useFavoriteData } from "@/shared/lib";
import { useMyProductItemStore } from "@/entities/my-product-item";
import { MyProductItem, StackInfoModal } from "@/entities/my-product-item";
import { DeleteMyProductButton } from "@/features/delete-my-product";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { GridSkeleton } from "@/widgets/grid-skeleton";
import type { User } from "@/shared/model";

const props = defineProps<{
  user: User | undefined;
}>();

const store = useMyProductItemStore();
const { favorite } = useFavoriteData();
const { myProducts, isLoading, isFetching, isError, refetch } = useSellerData();
</script>
