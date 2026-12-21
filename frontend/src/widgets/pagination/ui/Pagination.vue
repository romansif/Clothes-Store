<template>
  <nav class="grid grid-cols-[1fr_auto_1fr]">
    <button @click="pagination.prevPage()">←</button>
    <button v-for="n in totalPages" :key="n" @click="pagination.setPage(n)">{{ n }}</button>
    <button @click="pagination.nextPage()">→</button>
  </nav>
</template>

<script setup lang="ts">
import { usePaginationStore } from "@/shared/model";

const props = defineProps<{
  totalPages: number
}>()

const pagination = usePaginationStore()
</script>
