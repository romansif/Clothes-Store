<template>
  <div class="flex animate-pulse flex-col gap-10 motion-reduce:animate-none md:gap-15 lg:flex-row lg:gap-20">
    <div class="flex flex-col gap-5">
      <div class="h-23.75 w-48 rounded bg-neutral-200 md:h-28.75 md:w-56" />
      <div class="flex gap-5">
        <div v-for="i in 5" :key="i" class="h-12 w-11 rounded bg-neutral-200" />
      </div>
      <div class="mt-5 h-7 w-32 rounded bg-neutral-200" />
    </div>
    <div class="flex flex-col gap-5">
      <div v-for="i in 5" :key="i" class="flex items-center gap-9">
        <div class="h-7 w-10 shrink-0 rounded bg-neutral-200" />
        <div class="h-5 w-full rounded-sm bg-neutral-200 lg:w-100" />
        <div class="h-7 w-4 shrink-0 rounded bg-neutral-200" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>