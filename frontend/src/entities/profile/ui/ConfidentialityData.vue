<template>
  <ul v-if="props.user" class="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-10 xl:grid-cols-1">
    <li v-for="item in items" :key="item.key" class="flex items-center gap-3.5">
      <div class="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#F7F1E8]">
        <img :src="item.icon" alt="" loading="lazy" class="h-5.5 w-5.5" />
      </div>
      <div class="flex min-w-0 flex-col gap-0.5">
        <span class="text-sm font-normal text-[#A3A3A3]">{{ item.label }}</span>
        <span
          v-if="item.value"
          class="text-base font-semibold sm:text-lg"
          :class="item.key === 'email' || item.key === 'phone' ? 'whitespace-nowrap' : ''"
        >
          {{ item.value }}
        </span>
        <span v-else class="text-sm font-medium opacity-50">{{ item.empty }}</span>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { confidentialData } from "@/entities/profile";
import type { User } from "@/shared/model";

const props = defineProps<{
  user: User | undefined;
}>();

const { items } = confidentialData(props.user);
</script>
