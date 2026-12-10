<template>
  <div class="flex h-screen flex-col bg-[#F0F0F0]">
    <MainNavBar />
    <div
      class="grid min-h-0 flex-1 grid-cols-[440px_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden border-t border-[#A3A3A3] bg-white"
    >
      <ConversationWindow class="border-r border-[#A3A3A3]" />
      <ChatWindow />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ConversationWindow } from "@/widgets/conversation";
import { MainNavBar } from "@/widgets/navigation";
import { ChatWindow } from "@/widgets/chat-window";
</script>
