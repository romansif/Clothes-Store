<script setup lang="ts">
import { useConversationId } from "@/shared/lib";
import { useSideBarStore } from "@/widgets/navigation";
import { ConversationWindow } from "@/widgets/conversation";
import { MainNavBar, SideBar } from "@/widgets/navigation";
import { ChatWindow } from "@/widgets/chat-window";

const store = useSideBarStore();
const conversationId = useConversationId();
</script>

<template>
  <div class="flex h-dvh flex-col bg-[#F0F0F0] font-montserrat">
    <MainNavBar />
    <div
      class="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)] overflow-hidden border-t border-[#A3A3A3] bg-white lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[440px_minmax(0,1fr)]"
    >
      <ConversationWindow :class="['lg:border-r lg:border-[#A3A3A3]', conversationId ? 'hidden lg:flex' : 'flex']" />
      <ChatWindow :class="conversationId ? 'flex' : 'hidden lg:flex'" />
    </div>
  </div>
  <Transition name="sidebar">
    <SideBar v-if="store.sideBar" />
  </Transition>
</template>
