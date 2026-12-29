<script setup lang="ts">
import { OrderItemSkeleton } from "@/entities/order";
</script>

<template>
  <li class="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-gray-300" aria-hidden="true">
    <div class="flex flex-col gap-4 border-b border-gray-300 bg-[#F0F0F0] p-4 sm:p-5 lg:flex-row">
      <div class="flex min-w-0 flex-col gap-2.5">
        <div class="h-5 w-16 bg-neutral-200 sm:h-6"></div>
        <div class="flex flex-wrap items-center gap-2.5">
          <div class="h-5 w-24 bg-neutral-200 sm:h-6"></div>
          <div class="h-6 w-20 rounded-xl bg-neutral-200"></div>
        </div>
        <div class="h-5 w-40 bg-neutral-200"></div>
      </div>
      <div class="flex flex-wrap items-center gap-2.5 lg:ml-auto lg:flex-nowrap">
        <div class="h-10 w-36 rounded-full bg-neutral-200 sm:h-11"></div>
        <div class="h-10 w-28 rounded-full bg-neutral-200 sm:h-11"></div>
      </div>
    </div>
    <ul class="flex flex-col">
      <OrderItemSkeleton />
    </ul>
    <div class="flex flex-col gap-4 bg-gray-100 p-4 lg:flex-row lg:items-center">
      <div class="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:flex lg:gap-0">
        <div v-for="n in 3" :key="n" class="flex flex-col gap-1.5 lg:gap-2.5 lg:px-5 lg:py-2.5">
          <div class="h-4 w-20 bg-neutral-200 sm:h-5"></div>
          <div class="h-5 w-16 bg-neutral-200"></div>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 lg:ml-auto lg:gap-5">
        <div class="h-6 w-32 bg-neutral-200 sm:h-7"></div>
        <div class="h-14 w-full rounded-xl bg-neutral-200 sm:w-48"></div>
      </div>
    </div>
  </li>
</template>