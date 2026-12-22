<template>
  <li
    class="flex h-fit animate-pulse flex-col gap-4 rounded-xl border border-[#A3A3A3] bg-white p-3 sm:gap-5"
    aria-hidden="true"
  >
    <div class="flex items-center justify-between gap-3">
      <div class="flex flex-col gap-2">
        <div class="h-5 w-16 bg-neutral-200 sm:h-6"></div>
        <div class="h-5 w-28 bg-neutral-200 sm:h-6"></div>
      </div>
      <div class="h-8 w-24 shrink-0 rounded-xl bg-neutral-200"></div>
    </div>
    <div class="flex gap-3 sm:gap-5">
      <div class="h-36 w-28 shrink-0 rounded-2xl bg-neutral-200 sm:h-44 sm:w-36 xl:h-50 xl:w-40"></div>
      <div class="flex min-w-0 flex-1 flex-col gap-2 sm:gap-2.5">
        <div class="h-6 w-3/4 bg-neutral-200 sm:h-7"></div>
        <div class="h-4 w-1/3 bg-neutral-200"></div>
        <div class="flex flex-wrap gap-2 sm:gap-2.5">
          <div class="h-8 w-12 rounded-2xl bg-neutral-200"></div>
          <div class="h-8 w-24 rounded-2xl bg-neutral-200"></div>
          <div class="h-8 w-12 rounded-2xl bg-neutral-200"></div>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-5">
      <div v-for="n in 4" :key="n" class="h-6 rounded bg-neutral-200"></div>
    </div>
    <div class="flex justify-between gap-3 rounded-2xl bg-[#F0F0F0] px-4 py-3 sm:px-5">
      <div v-for="n in 3" :key="n" class="flex flex-col items-center gap-2 sm:gap-2.5">
        <div class="h-4 w-12 rounded bg-neutral-200 sm:h-5"></div>
        <div class="h-5 w-16 rounded bg-neutral-200 sm:h-6"></div>
      </div>
    </div>
    <div class="flex gap-2.5">
      <div class="h-12.5 flex-1 rounded-full bg-neutral-200"></div>
      <div class="h-12.5 w-38 shrink-0 rounded-full bg-neutral-200"></div>
    </div>
  </li>
</template>

<script setup></script>
