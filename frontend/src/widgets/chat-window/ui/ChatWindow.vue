<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useConversationId } from "@/shared/lib";
import { ChatHeader, MessageList } from "@/widgets/chat-window";
import { SendMessageForm } from "@/features/send-message";

const { t } = useI18n();
const conversationId = useConversationId();
</script>

<template>
  <div v-if="conversationId" class="min-h-0 flex-col">
    <ChatHeader />
    <MessageList />
    <SendMessageForm />
  </div>
  <div v-else class="flex items-center justify-center">
    <span class="rounded-full bg-[rgba(0,0,0,0.8)] px-4 py-1 text-white">
      {{ t("conversation.chooseConversation") }}
    </span>
  </div>
</template>
