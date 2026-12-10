<template>
  <div class="relative flex min-h-0 flex-1 flex-col">
    <TransitionGroup
      name="list"
      tag="ul"
      class="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto scroll-smooth py-5 md:px-5"
      :ref="setList"
      @scroll.passive="onScroll()"
    >
      <Message v-for="message in messages"
               :key="message.id"
               :message="message"
               @toggle-message-photos="toggleMessagePhotos" />
    </TransitionGroup>
    <Transition name="message">
      <button v-if="showJump"
              type="button"
              class="absolute right-6.5 bottom-2.5 cursor-pointer rounded-full bg-[#FAF9F7] p-3 shadow-md"
              @click="scrollToBottom()"
      >
        <img :src="down" alt="" class="h-7 w-7" />
      </button>
    </Transition>
  </div>
  <Transition name="modal">
    <MessagePhotos v-if="messagePhotoModal" />
  </Transition>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import {
  onScroll,
  scrollToBottom,
  useMessageData,
  setList,
  toggleMessagePhotos,
  showJump,
  messagePhotoModal
} from "@/widgets/chat-window";
import { Message } from "@/entities/message";
import { MessagePhotos } from "@/widgets/chat-window";

import down from "@/assets/icons/arrows/arrow-down.svg";

const { messages } = useMessageData();

onMounted( async () => {
  await scrollToBottom()
});
</script>
