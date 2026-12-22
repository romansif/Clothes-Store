<template>
  <li
      class="flex min-w-0 animate-pulse flex-col gap-4 overflow-hidden rounded-xl bg-white p-4 motion-reduce:animate-none"
      aria-hidden="true"
  >
    <div class="h-78.5 w-full bg-neutral-200 md:h-110" />

    <div class="flex items-center justify-between gap-4">
      <div class="h-7 w-2/3 rounded bg-neutral-200" />
      <div class="h-7 w-7 shrink-0 rounded bg-neutral-200" />
    </div>
    <div class="h-4 w-28 rounded bg-neutral-200" />

    <div class="flex flex-wrap gap-2">
      <div v-for="i in 6" :key="i" class="h-7 w-16 rounded-full bg-neutral-200" />
    </div>

    <div class="h-20 w-full rounded-xl bg-neutral-200" />

    <div class="flex items-center justify-between gap-4 border-t-2 border-neutral-200 pt-2.5">
      <div class="h-8 w-24 rounded bg-neutral-200" />
      <div class="h-10 w-28 rounded-full bg-neutral-200" />
    </div>
  </li>
</template>

<script setup>

</script>