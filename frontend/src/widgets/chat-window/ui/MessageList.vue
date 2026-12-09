<template>
  <TransitionGroup name="list" tag="ul" class="flex min-h-0 flex-1 flex-col gap-10 overflow-y-auto py-5 md:px-5">
    <Message v-for="message in messages"
             :key="message.id"
             :message="message" />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { Message } from "@/entities/message";
import { useMessageData } from "@/widgets/chat-window";

const { messages } = useMessageData()
</script>
