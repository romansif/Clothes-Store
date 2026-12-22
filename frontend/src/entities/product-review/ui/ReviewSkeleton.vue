<template>
  <li
    class="flex animate-pulse flex-col gap-2 border-t border-[#D9D9D9] py-5 motion-reduce:animate-none"
    aria-hidden="true"
  >
    <div class="flex w-full gap-10">
      <div class="h-15.5 w-15.5 shrink-0 rounded-full bg-neutral-200" />
      <div class="flex min-w-0 flex-1 flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-1 flex-col gap-2.5">
          <div class="h-7 w-32 rounded bg-neutral-200" />
          <div class="hidden h-4 w-3/4 rounded bg-neutral-200 sm:block" />
        </div>
        <div class="flex flex-col gap-2.5">
          <div class="h-5 w-24 rounded bg-neutral-200 sm:ml-auto" />
          <div class="flex gap-1.5 sm:justify-end md:gap-2.5">
            <div v-for="i in 5" :key="i" class="h-8 w-8 rounded bg-neutral-200" />
          </div>
        </div>
      </div>
    </div>
    <div class="mt-2.5 flex flex-col gap-5">
      <div class="h-4 w-full rounded bg-neutral-200 sm:hidden" />
      <div class="grid grid-cols-2 gap-5 gap-y-2.5 md:grid-cols-4 lg:gap-0">
        <div v-for="i in 4" :key="i" class="h-40 w-full rounded-lg bg-neutral-200 md:h-60 md:w-45 lg:h-70 lg:w-55" />
      </div>
    </div>
  </li>
</template>

<script setup lang="ts"></script>
