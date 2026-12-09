<template>
  <li class="flex flex-col p-5 border-b border-[#A3A3A3]">
    <div class="flex gap-5">
      <img :src="avatar()" alt="" class="rounded-full w-15 h-15">
      <div class="flex flex-col gap-2.5 font-semibold w-full">
        <div class="flex items-center">
          <div class="flex flex-col gap-2.5">
            <span class="text-lg">{{ props.conversation.interlocutor.companyName || props.conversation.interlocutor.name }}</span>
            <span class="text-sm text-[#A3A3A3]">{{ props.conversation.product.title }}</span>
          </div>
          <span class="ml-auto text-[#A3A3A3]">{{ props.conversation.created_at }}</span>
        </div>
        <span class="text-[#A3A3A3]">{{ props.conversation.lastMessageBody }}</span>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import { userAvatar } from "@/shared/lib";
import type { ConversationType } from "@/entities/conversation";

const { avatar } = userAvatar()

const props = defineProps<{
  conversation: ConversationType
}>()
</script>

