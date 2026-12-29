<script setup lang="ts">
const chips = ["w-16", "w-24", "w-20", "w-24", "w-16"]
</script>

<template>
  <li class="animate-pulse border-b border-gray-300" aria-hidden="true">
    <div class="flex gap-3 p-4 sm:gap-5 sm:px-4 sm:py-8">
      <div class="h-32 w-24 shrink-0 rounded bg-neutral-200 sm:h-48 sm:w-40 lg:h-60 lg:w-50"></div>
      <div class="flex min-w-0 flex-1 flex-col gap-4 sm:gap-5">
        <div class="flex flex-col gap-3 sm:flex-row sm:justify-between sm:gap-10">
          <div class="flex min-w-0 flex-1 flex-col gap-2.5">
            <div class="h-5 w-24 bg-neutral-200 sm:h-6"></div>
            <div class="flex items-center gap-2.5">
              <div class="h-5 w-1/2 max-w-60 bg-neutral-200 sm:h-6"></div>
              <div class="h-6 w-20 shrink-0 rounded-full bg-neutral-200"></div>
            </div>
            <div class="flex flex-col gap-2">
              <div class="h-4 w-full max-w-170 bg-neutral-200"></div>
              <div class="h-4 w-2/3 bg-neutral-200"></div>
            </div>
          </div>
          <div class="flex flex-col gap-1.5 sm:items-end sm:gap-2.5">
            <div class="h-5 w-32 bg-neutral-200"></div>
            <div class="h-6 w-24 bg-neutral-200 sm:h-7"></div>
          </div>
        </div>
        <div class="mt-auto flex flex-wrap items-end justify-between gap-4">
          <div class="flex flex-wrap gap-2 sm:gap-2.5">
            <div v-for="(w, n) in chips" :key="n" :class="['h-8 rounded-lg bg-neutral-200', w]"></div>
          </div>
          <div class="flex w-full flex-col gap-2 sm:ml-auto sm:w-fit">
            <div class="flex flex-col gap-2 sm:flex-row">
              <div class="h-11 rounded-xl bg-neutral-200 sm:w-36"></div>
              <div class="h-11 rounded-xl bg-neutral-200 sm:w-36"></div>
            </div>
            <div class="h-11 rounded-xl bg-neutral-200"></div>
          </div>
        </div>
      </div>
    </div>
  </li>
</template>
