<template>
  <li class="flex flex-col gap-1.5">
    <div class="flex flex-wrap gap-5 bg-black text-white rounded-2xl w-fit px-5 py-2.5 ml-auto">
      <span>{{ props.message.body }}</span>
    </div>
    <span class="ml-auto text-sm text-[#A3A3A3]">{{ props.message.time_created_at }}</span>
  </li>
</template>

<script setup lang="ts">
import type { MessageProps } from "@/entities/message";

const props = defineProps<{
  message: MessageProps
}>()
</script>

