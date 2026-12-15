<template>
  <li :class="useConversation(props.conversation).value">
    <router-link :to="{ path: `/conversations/${props.conversation.id}` }">
      <div class="flex gap-5">
        <img :src="avatar()" alt="" class="h-15 w-15 rounded-full" />
        <div class="flex w-full flex-col gap-1.5">
          <div class="flex items-center">
            <div class="flex flex-col gap-1.5">
              <span class="text-lg font-semibold">
                {{ props.conversation.interlocutor.companyName || props.conversation.interlocutor.name }}
              </span>
              <span class="text-[#A3A3A3]">{{ props.conversation.product.title }}</span>
            </div>
            <span class="ml-auto text-[#A3A3A3]">{{ props.conversation.time_last_message_at }}</span>
          </div>
          <div :class="['flex items-center gap-1', isReadOrYour ? 'text-[#A3A3A3]' : 'text-black']">
            <span v-if="isYour">{{ t("conversation.you") }}</span>
            <span>{{ isMessageOrPhotos }}</span>
          </div>
        </div>
      </div>
    </router-link>
  </li>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { userAvatar, useUserData } from "@/shared/lib";
import { useConversationId } from "@/shared/lib";
import { useConversation } from "@/entities/conversation";
import type { ConversationType } from "@/entities/conversation";

const props = defineProps<{
  conversation: ConversationType;
}>();

const conversationId = useConversationId();

const { t } = useI18n();
const { user } = useUserData();
const { avatar } = userAvatar(() => props.conversation.interlocutor?.avatarUrl);

const isReadOrYour = computed(
  () => props.conversation?.id === conversationId.value || props.conversation?.lastSenderId === user.value?.id,
);

const isYour = computed(() => props.conversation?.lastSenderId === user.value?.id);

const isMessageOrPhotos = computed(() =>
  props.conversation.lastMessageBody.length ? props.conversation.lastMessageBody : t("conversation.photo"),
);
</script>
