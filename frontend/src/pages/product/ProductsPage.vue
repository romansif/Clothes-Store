<template>
  <main class="flex justify-center xl:gap-21.5">
    <FilterProducts />
    <div class="flex flex-col">
      <HeaderFilter />
      <ProductList :user="user" />
    </div>
  </main>
  <Transition name="sidebar">
    <AsideFilter v-if="filterAside" />
  </Transition>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { filterAside } from "@/widgets/filter-product";
import { AsideFilter, HeaderFilter } from "@/widgets/filter-product";
import { FilterProducts } from "@/widgets/filter-product";
import { ProductList } from "@/widgets/product-list";

const { user } = useUserData();
</script>
