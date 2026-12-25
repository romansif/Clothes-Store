<script setup lang="ts">
import { baseConversation } from "@/entities/conversation/model/conversation.variants";
</script>

<template>
  <li :class="[baseConversation, 'animate-pulse']" aria-hidden="true">
    <div class="flex gap-3 sm:gap-5">
      <div class="h-12 w-12 shrink-0 rounded-full bg-[#E5E5E2] sm:h-15 sm:w-15"></div>
      <div class="flex min-w-0 flex-1 flex-col gap-1.5">
        <div class="flex items-center gap-3">
          <div class="flex min-w-0 flex-1 flex-col gap-1">
            <div class="h-6 w-2/5 rounded bg-[#E5E5E2] sm:h-7"></div>
            <div class="h-4 w-3/5 rounded bg-[#E5E5E2] sm:h-5"></div>
          </div>
          <div class="ml-auto h-4 w-10 shrink-0 rounded bg-[#E5E5E2]"></div>
        </div>
        <div class="h-4 w-4/5 rounded bg-[#E5E5E2] sm:h-5"></div>
      </div>
    </div>
  </li>
</template>
