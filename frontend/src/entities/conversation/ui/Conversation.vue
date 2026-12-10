<template>
  <li :class="useConversation(props.conversation).value">
    <router-link :to="{ path: `/conversations/${props.conversation.id}` }">
      <div class="flex gap-5">
        <img :src="avatar()" alt="" class="rounded-full w-15 h-15">
        <div class="flex flex-col gap-1.5 w-full">
          <div class="flex items-center">
            <div class="flex flex-col gap-1.5">
              <span class="text-lg font-semibold">
                {{ props.conversation.interlocutor.companyName || props.conversation.interlocutor.name }}
              </span>
              <span class="text-[#A3A3A3]">{{ props.conversation.product.title }}</span>
            </div>
            <span class="ml-auto text-[#A3A3A3]">{{ props.conversation.time_last_message_at }}</span>
          </div>
          <span class="text-[#A3A3A3] font-medium">{{ props.conversation.lastMessageBody }}</span>
        </div>
      </div>
    </router-link>
  </li>
</template>

<script setup lang="ts">
import { userAvatar } from "@/shared/lib";
import { useConversation } from "@/entities/conversation";
import type { ConversationType } from "@/entities/conversation";

const props = defineProps<{
  conversation: ConversationType
}>()

const { avatar } = userAvatar(() => props.conversation.interlocutor?.avatarUrl)
</script>

