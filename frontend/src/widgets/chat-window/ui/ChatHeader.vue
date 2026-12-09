<template>
  <header v-if="conversation" class="flex flex-col shrink-0 border-b border-[#A3A3A3]">
    <div class="flex items-center gap-5 w-full border-b border-[#A3A3A3] p-5">
      <img :src="avatar()" alt="" class="h-15 w-15 rounded-full">
      <div class="flex w-full items-center gap-5 font-semibold">
        <div class="flex flex-col gap-2.5">
          <span class="text-lg">{{ conversation.interlocutor.companyName || conversation.interlocutor.name }}</span>
          <span class="text-[#A3A3A3]">{{ t("conversation.replyTime") }}</span>
        </div>
        <button class="ml-auto rounded-xl border border-[#A3A3A3] px-5 py-2.5">
          {{ t("conversation.sellerProfile") }}
        </button>
      </div>
    </div>
    <div class="flex items-center gap-5 w-full bg-[#FAF9F7] p-5">
      <img :src="conversation.product.images[0].url" alt="" class="h-20 w-20 rounded-xl">
      <div class="flex w-full items-center gap-5 font-semibold">
        <div class="flex flex-col gap-2.5">
          <span class="text-lg">{{ conversation.product.title }}</span>
          <span class="text-[#A3A3A3]">{{ conversation.product.colors }} {{ conversation.product.sizes }}</span>
        </div>
        <div class="flex items-center gap-5 ml-auto px-5 py-2.5">
          <span class="text-xl font-medium">$ {{ conversation.product.price }}</span>
          <router-link :to="{ path: `/shop/product/info/${conversation.product.id}`}" class="border-b border-black text-sm">
            {{ t("conversation.openItem") }}
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { userAvatar } from "@/shared/lib";
import { useI18n } from "vue-i18n";
import { useChatConversation } from "@/widgets/chat-window";

const { t } = useI18n()
const { avatar } = userAvatar()
const { conversation } = useChatConversation()
</script>

