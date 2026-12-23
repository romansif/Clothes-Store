<script setup lang="ts"></script>

<template>
  <div
    class="mx-auto mt-6 flex w-full max-w-7xl animate-pulse flex-col items-center gap-8 px-4 motion-reduce:animate-none md:mt-12 md:px-6 lg:flex-row lg:justify-between"
  >
    <div class="w-full lg:flex-1">
      <div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center sm:gap-8 lg:gap-12">
        <div class="aspect-4/5 w-full min-w-0 bg-neutral-200 md:w-97" />
        <div class="flex gap-3 p-1 sm:flex-col sm:gap-4 sm:p-0">
          <div v-for="img in 4" :key="img" class="h-22 w-18 shrink-0 bg-neutral-200" />
        </div>
      </div>
    </div>
    <div class="flex w-full flex-col md:w-125 lg:shrink-0">
      <div class="h-7 w-2/3 bg-neutral-200 md:h-8" />
      <div class="mt-2 h-4 w-1/3 bg-neutral-200" />
      <div class="mt-4 flex justify-between">
        <div class="h-4 w-1/3 bg-neutral-200" />
        <div class="h-5 w-16 bg-neutral-200" />
      </div>
      <div class="mt-5 h-4 w-full bg-neutral-200" />
      <div class="mt-2 h-4 w-4/5 bg-neutral-200" />
      <div class="mt-3.5 flex flex-col gap-6 sm:gap-7">
        <div class="flex flex-col gap-3">
          <div class="h-5 w-16 bg-neutral-200" />
          <div class="flex gap-3 sm:gap-5">
            <div v-for="color in 6" :key="color" class="h-15 w-15 bg-neutral-200" />
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <div class="h-5 w-20 bg-neutral-200" />
          <div class="flex flex-wrap gap-3 sm:gap-5">
            <div v-for="size in 6" :key="size" class="h-15 w-15 bg-neutral-200" />
          </div>
          <div class="h-4" />
        </div>
      </div>
      <div class="mt-4 flex flex-col gap-6">
        <div class="flex flex-col gap-3">
          <div class="h-5 w-32 bg-neutral-200" />
          <div class="h-5 w-40 bg-neutral-200" />
        </div>
        <div class="h-13 w-full rounded-full bg-neutral-200" />
      </div>
    </div>
  </div>
</template>
