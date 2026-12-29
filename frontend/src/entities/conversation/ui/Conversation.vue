<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { userAvatar, useUserData } from "@/shared/lib";
import { useConversationId } from "@/shared/lib";
import { useConversation } from "@/entities/conversation";
import type { ConversationType } from "@/entities/conversation";
import { ROUTES } from "@/shared/routes";

const props = defineProps<{
  conversation: ConversationType;
}>();

const conversationId = useConversationId();

const { t } = useI18n();
const { user } = useUserData();
const { avatar } = userAvatar(() => props.conversation.interlocutor?.avatarUrl);

const isReadOrYour = computed(() => props.conversation?.id === conversationId.value || props.conversation?.lastSenderId === user.value?.id);

const isYour = computed(() => props.conversation?.lastSenderId === user.value?.id);

const isMessageOrPhotos = computed(() =>
  props.conversation.lastMessageBody.length ? props.conversation.lastMessageBody : t("conversation.photo"),
);
</script>

<template>
  <li :class="useConversation(props.conversation).value">
    <router-link :to="{ name: ROUTES.conversations, params: { id: props.conversation.id } }" class="block">
      <div class="flex gap-3 sm:gap-5">
        <img :src="avatar()" alt="" loading="eager" class="h-12 w-12 shrink-0 rounded-full sm:h-15 sm:w-15" />
        <div class="flex min-w-0 flex-1 flex-col gap-1.5">
          <div class="flex items-center gap-3">
            <div class="flex min-w-0 flex-col gap-1">
              <span class="truncate text-base font-semibold sm:text-lg">
                {{ props.conversation.interlocutor.companyName || props.conversation.interlocutor.name }}
              </span>
              <span class="truncate text-sm text-[#6B6B6B] sm:text-base">{{ props.conversation.product.title }}</span>
            </div>
            <span class="ml-auto shrink-0 text-sm text-[#6B6B6B]">{{ props.conversation.time_last_message_at }}</span>
          </div>
          <div :class="['flex min-w-0 items-center gap-1 text-sm sm:text-base', isReadOrYour ? 'text-[#6B6B6B]' : 'text-black']">
            <span v-if="isYour" class="shrink-0">{{ t("conversation.you") }}</span>
            <span class="truncate">{{ isMessageOrPhotos }}</span>
          </div>
        </div>
      </div>
    </router-link>
  </li>
</template>
