<template>
  <div class="flex flex-col">
    <ChatHeader />
    <MessageList />
    <SendMessageForm />
  </div>
</template>

<script setup lang="ts">
import { ChatHeader, MessageList } from "@/widgets/chat-window";
import { SendMessageForm } from "@/features/send-message";
</script>

