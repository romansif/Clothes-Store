<script setup lang="ts">
import { useConversationsData } from "@/widgets/conversation";
import { Conversation, ConversationSkeleton } from "@/entities/conversation";

const { conversations, isLoading } = useConversationsData();
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="flex min-h-0 flex-1 flex-col overflow-y-auto">
    <ConversationSkeleton v-if="isLoading" v-for="i in 5" :key="i" />
    <Conversation
      v-else-if="conversations.length > 0"
      v-for="conversation in conversations"
      :key="conversation.id"
      :conversation="conversation"
    />
  </TransitionGroup>
</template>
