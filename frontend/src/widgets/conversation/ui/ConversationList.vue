<template>
  <TransitionGroup name="list" tag="ul" class="flex min-h-0 flex-1 flex-col overflow-y-auto">
    <Conversation v-for="conversation in conversations"
                  :key="conversation.id"
                  :conversation="conversation"  />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { Conversation } from "@/entities/conversation";
import { useConversationsData } from "@/widgets/conversation/lib/use-conversation-data";

const { conversations } = useConversationsData()
</script>

