<template>
  <main class="flex flex-col">
    <SellerList :user="user" />
    <Pagination :total-pages="totalPages" class="fixed inset-x-0 bottom-0 bg-white/90 px-4 py-3" />
  </main>
  <Transition name="modal">
    <DeleteModal v-if="baseDelete.state.open" />
  </Transition>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { useBaseDeleteStore } from "@/shared/ui/base-delete";
import { SellerList, useSellerData } from "@/widgets/seller-list";
import { DeleteModal } from "@/shared/ui/base-delete";
import { Pagination } from "@/shared/ui/pagination";

const baseDelete = useBaseDeleteStore();
const { user } = useUserData();
const { totalPages } = useSellerData();
</script>
