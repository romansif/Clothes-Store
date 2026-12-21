<template>
  <main class="flex justify-center xl:gap-21.5">
    <FilterProducts />
    <div class="flex flex-col">
      <HeaderFilter />
      <ProductList :user="user" />
      <Pagination :total-pages="totalPages" />
    </div>
  </main>
  <Transition name="sidebar">
    <AsideFilterProducts v-if="filter.filterAside" />
  </Transition>
</template>

<script setup lang="ts">
import { useProductListData, useUserData } from "@/shared/lib";
import { useFilterStore } from "@/widgets/filter-product";
import { AsideFilterProducts, HeaderFilter } from "@/widgets/filter-product";
import { FilterProducts } from "@/widgets/filter-product";
import { ProductList } from "@/widgets/product-list";
import { Pagination } from "@/widgets/pagination";

const filter = useFilterStore();
const { user } = useUserData();
const { totalPages } = useProductListData();
</script>
