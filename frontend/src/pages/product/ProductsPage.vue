<script setup lang="ts">
import { useProductListData, useUserData } from "@/shared/lib";
import { useFilterStore } from "@/widgets/filter-product";
import { AsideFilterProducts, HeaderFilter } from "@/widgets/filter-product";
import { FilterProducts } from "@/widgets/filter-product";
import { ProductList } from "@/widgets/product-list";
import { Pagination } from "@/shared/ui/pagination";

const filter = useFilterStore();
const { user } = useUserData();
const { totalPages } = useProductListData();
</script>

<template>
  <main class="flex justify-center xl:gap-21.5">
    <FilterProducts />
    <div class="flex min-w-0 flex-1 flex-col gap-7">
      <HeaderFilter />
      <div class="flex flex-col gap-2.5">
        <ProductList :user="user" />
        <Pagination :total-pages="totalPages" />
      </div>
    </div>
  </main>
  <Transition name="sidebar">
    <AsideFilterProducts v-if="filter.filterAside" />
  </Transition>
</template>
