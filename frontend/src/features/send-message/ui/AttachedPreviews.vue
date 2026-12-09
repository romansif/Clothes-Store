<template>
  <TransitionGroup name="list" tag="ul" mode="out-in">
    <li class="relative h-18 w-18">
      <img src="" alt="" class="h-full w-full rounded-xl object-cover" />
      <button
          type="button"
          class="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-black text-xs text-white"
      >
        ✕
      </button>
    </li>
  </TransitionGroup>
</template>

<script setup lang="ts">

</script>
