<template>
  <div v-if="conversationId" class="flex flex-col">
    <ChatHeader />
    <MessageList />
    <SendMessageForm />
  </div>
  <div v-else class="flex justify-center items-center">
    <span class="text-white bg-[rgba(0,0,0,0.8)] rounded-full px-4 py-1">{{ t("conversation.chooseConversation") }}</span>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useConversationId } from "@/entities/conversation";
import { ChatHeader, MessageList } from "@/widgets/chat-window";
import { SendMessageForm } from "@/features/send-message";

const { t } = useI18n()
const conversationId = useConversationId()
</script>

