<script setup lang="ts">
import { Conversation } from "@/entities/conversation";
import { useSearchConversationStore } from "@/widgets/conversation";
import { useConversationsData } from "@/widgets/conversation/lib/use-conversation-data";

const store = useSearchConversationStore()
const { conversations } = useConversationsData(store.search);
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="flex min-h-0 flex-1 flex-col overflow-y-auto">
    <Conversation v-for="conversation in conversations" :key="conversation.id" :conversation="conversation" />
  </TransitionGroup>
</template>
