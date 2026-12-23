<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useMessageData, useMessageList, useMessagePhotosStore } from "@/widgets/chat-window";
import { Message } from "@/entities/message";
import { MessagePhotos } from "@/widgets/chat-window";

import down from "@/assets/icons/arrows/arrow-down.svg";

const { t } = useI18n();
const store = useMessagePhotosStore();
const { setList, scrollToBottom, onScroll } = useMessageList();
const { messages } = useMessageData();

onMounted(async () => {
  await scrollToBottom();
});
</script>

<template>
  <div class="relative flex min-h-0 flex-1 flex-col">
    <TransitionGroup
      name="list"
      tag="ul"
      class="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-3 py-4 sm:px-5 lg:gap-10"
      :ref="setList"
      @scroll.passive="onScroll()"
    >
      <Message v-for="message in messages" :key="message.id" :message="message" @toggle-message-photos="store.toggleMessagePhotos" />
    </TransitionGroup>
    <Transition name="message">
      <button
        v-if="store.showJump"
        type="button"
        :aria-label="t('aria.scrollToBottom')"
        class="absolute right-6.5 bottom-2.5 cursor-pointer rounded-full bg-[#FAF9F7] p-3 shadow-md"
        @click="scrollToBottom()"
      >
        <img :src="down" alt="" loading="lazy" class="h-7 w-7" />
      </button>
    </Transition>
  </div>
  <Transition name="modal">
    <MessagePhotos v-if="store.messagePhotoModal" />
  </Transition>
</template>
