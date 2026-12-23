<script setup lang="ts">
import { PRODUCT_CARD_VARIANTS } from "@/shared/ui/product-card";
import type { ProductCardVariant } from "@/shared/ui/product-card";

const props = defineProps<{
  variant: ProductCardVariant;
}>();
</script>

<template>
  <template v-if="props.variant === 'myProduct'">
    <li
      v-for="i in 3"
      :key="i"
      aria-hidden="true"
      class="flex w-full animate-pulse flex-col border border-[#A3A3A3] bg-white p-4 md:flex-row"
    >
      <div class="h-78.5 w-full shrink-0 bg-neutral-200 md:h-110 md:w-90" />
      <div class="flex min-w-0 flex-1 flex-col gap-5 p-5 md:px-10">
        <div class="h-8 w-1/3 bg-neutral-200" />
        <div class="h-4 w-24 bg-neutral-200" />
        <div class="flex flex-wrap gap-3">
          <div v-for="n in 4" :key="n" class="w-20-full h-8 bg-neutral-200" />
        </div>
        <div class="h-4 w-1/2 bg-neutral-200" />
        <div class="max-w-xl-xl h-24 w-full bg-neutral-200" />
        <div class="h-8 w-2/3 max-w-md bg-neutral-200" />
        <div class="mt-auto flex items-center justify-between gap-4">
          <div class="h-8 w-28 bg-neutral-200" />
          <div class="h-12 w-40 rounded-full bg-neutral-200 md:w-60" />
        </div>
      </div>
    </li>
  </template>
  <li v-else :class="['flex flex-col', PRODUCT_CARD_VARIANTS[props.variant].root]" aria-hidden="true">
    <div class="animate-pulse motion-reduce:animate-none">
      <div :class="['bg-neutral-200', PRODUCT_CARD_VARIANTS[props.variant].size]" />
      <div class="mt-2 flex h-5 items-center sm:h-7">
        <div class="h-3 w-1/2 bg-neutral-200 sm:h-4" />
      </div>
      <div class="flex h-5 items-center justify-between gap-2 sm:h-7">
        <div class="h-3 w-2/3 bg-neutral-200 sm:h-4" />
        <div class="h-3 w-10 bg-neutral-200 sm:h-4" />
      </div>
    </div>
  </li>
</template>
