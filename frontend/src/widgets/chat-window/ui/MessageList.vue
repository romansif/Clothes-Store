<template>
  <div class="relative flex min-h-0 flex-1 flex-col">
    <TransitionGroup name="list" tag="ul"
                     class="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto py-5 md:px-5 scroll-smooth"
                     ref="list"
                     @scroll.passive="onScroll()">
      <Message v-for="message in messages"
               :key="message.id"
               :message="message" />
    </TransitionGroup>
    <Transition name="message">
      <button v-if="showJump"
              type="button"
              class="absolute right-6.5 bottom-2.5 cursor-pointer rounded-full bg-[#FAF9F7] p-3 shadow-md"
              @click="scrollToBottom()">
        <img :src="down" alt="" class="w-7 h-7">
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted } from "vue";
import { onScroll, scrollToBottom, useMessageData, getEl, showJump, list } from "@/widgets/chat-window";
import { Message } from "@/entities/message";

import down from "@/assets/icons/arrows/arrow-down.svg";

const { messages } = useMessageData()

onMounted(async () => {
  await nextTick();
  const el = getEl();
  el?.scrollTo({ top: el.scrollHeight });
})
</script>
