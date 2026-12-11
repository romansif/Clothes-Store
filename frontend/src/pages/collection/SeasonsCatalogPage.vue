<template>
  <main class="flex flex-col gap-6">
    <HeaderCatalog />
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-10 xl:grid-cols-4">
      <SeasonsCatalog />
    </div>
  </main>
</template>

<script setup lang="ts">
import { HeaderCatalog } from "@/widgets/navigation";
import { SeasonsCatalog } from "@/widgets/season-catalog";
</script>
