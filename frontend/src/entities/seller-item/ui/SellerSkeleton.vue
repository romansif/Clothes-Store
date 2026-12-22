<template>
  <li
      class="grid w-full animate-pulse grid-cols-1 items-start gap-6 rounded-xl bg-white p-4 motion-reduce:animate-none sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-6 md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-5"
      aria-hidden="true"
  >
    <div class="md:row-span-2">
      <div class="w-full shrink-0 sm:w-72 xl:w-90">
        <div class="h-78.5 w-full bg-neutral-200 md:h-110" />
      </div>
    </div>
    <div class="flex min-w-0 flex-col gap-4 lg:gap-5">
      <div class="flex items-start justify-between gap-4">
        <div class="h-8 w-2/3 rounded bg-neutral-200" />
        <div class="flex shrink-0 items-center gap-5">
          <div class="h-7 w-7 rounded bg-neutral-200" />
          <div class="h-7 w-7 rounded bg-neutral-200" />
        </div>
      </div>
      <div class="h-4 w-28 rounded bg-neutral-200" />
      <div class="flex flex-wrap gap-2.5">
        <div v-for="i in 4" :key="i" class="h-8 w-20 rounded-full bg-neutral-200" />
      </div>
      <div class="flex flex-col gap-2">
        <div class="h-4 w-full rounded bg-neutral-200" />
        <div class="h-4 w-3/4 rounded bg-neutral-200" />
      </div>
    </div>
    <div class="flex min-w-0 flex-col gap-4 sm:col-span-2 md:col-span-1 md:col-start-2 lg:gap-5">
      <div class="h-24 w-full max-w-xl rounded-xl bg-neutral-200" />
      <div class="flex flex-wrap items-center gap-x-10 gap-y-3">
        <div class="flex items-center gap-2.5">
          <div class="h-4 w-12 rounded bg-neutral-200" />
          <div v-for="i in 2" :key="i" class="h-7 w-7 rounded-full bg-neutral-200" />
        </div>
        <div class="flex items-center gap-2.5">
          <div class="h-4 w-14 rounded bg-neutral-200" />
          <div v-for="i in 3" :key="i" class="h-7 w-10 rounded-lg bg-neutral-200" />
        </div>
      </div>
      <div class="flex flex-wrap items-end justify-between gap-4 border-t-2 border-neutral-200 pt-2.5">
        <div class="h-9 w-32 rounded bg-neutral-200" />
        <div class="h-12 w-40 rounded-full bg-neutral-200" />
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">

</script>

