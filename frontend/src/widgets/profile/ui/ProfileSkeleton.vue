<script setup lang="ts">
const groups = [2, 2, 1];
</script>

<template>
  <div class="flex w-full max-w-200 animate-pulse flex-col items-center justify-center gap-8" aria-busy="true">
    <div class="flex w-full items-center gap-6 rounded-xl bg-white p-6 sm:gap-16">
      <div class="h-15 w-15 shrink-0 rounded-full bg-neutral-200 sm:h-30 sm:w-30"></div>
      <div class="flex flex-col gap-3">
        <div class="h-8 w-40 rounded bg-neutral-200"></div>
        <div class="h-6 w-28 rounded bg-neutral-200"></div>
        <div class="h-6 w-30 rounded-full bg-neutral-200"></div>
      </div>
      <div class="ml-auto hidden h-10 w-22 rounded-xl bg-neutral-200 md:block"></div>
    </div>

    <div class="flex w-full flex-col gap-4 rounded-xl bg-white py-4">
      <div v-for="(rows, g) in groups" :key="g" class="flex flex-col">
        <div class="mx-6 mb-2 h-4 w-24 rounded bg-neutral-200"></div>
        <div
            v-for="r in rows"
            :key="r"
            class="flex items-center gap-4 px-6 py-4"
            :class="{ 'border-b border-gray-200': r < rows }"
        >
          <div class="h-10 w-10 shrink-0 rounded-xl bg-neutral-200"></div>
          <div class="h-5 w-44 rounded bg-neutral-200"></div>
          <div class="ml-auto h-5 w-5 rounded bg-neutral-200"></div>
        </div>
      </div>
    </div>
  </div>
</template>
