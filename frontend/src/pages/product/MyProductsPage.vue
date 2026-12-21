<template>
  <main class="flex flex-col">
    <MyProductList :user="user" />
    <Pagination :total-pages="totalPages" />
  </main>
  <Transition name="modal">
    <DeleteModal v-if="baseDelete.state.open" />
  </Transition>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { useBaseDeleteStore } from "@/shared/ui/base-delete";
import { MyProductList, useMyProductsData } from "@/widgets/my-product-list";
import { DeleteModal } from "@/shared/ui/base-delete";
import { Pagination } from "@/widgets/pagination";

const baseDelete = useBaseDeleteStore();
const { user } = useUserData();
const { totalPages } = useMyProductsData();
</script>
