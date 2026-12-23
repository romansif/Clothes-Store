<template>
  <div class="flex w-full animate-pulse flex-col md:w-175" aria-busy="true">
    <div class="flex py-5">
      <div class="flex items-center gap-5 sm:gap-10">
        <div class="h-15 w-15 shrink-0 rounded-full bg-gray-200 sm:h-25 sm:w-25"></div>
        <div class="flex flex-col gap-4">
          <div class="h-8 w-38 rounded bg-gray-200 sm:w-50"></div>
          <div class="h-5 w-28 rounded bg-gray-200 sm:w-40"></div>
        </div>
      </div>
      <div class="ml-auto hidden md:flex">
        <div class="h-10 w-22 rounded-xl bg-gray-200"></div>
      </div>
    </div>
    <div class="flex flex-col border-t border-gray-300">
      <div v-for="i in 5" :key="i" class="flex items-center justify-between py-6 border-b border-gray-300">
        <div class="h-6 w-48 rounded bg-gray-200"></div>
        <div class="h-6 w-6 rounded bg-gray-200"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>
