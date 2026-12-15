<template>
  <header v-if="conversation" class="flex shrink-0 flex-col border-b border-[#A3A3A3]">
    <div class="flex w-full items-center gap-5 border-b border-[#A3A3A3] p-5">
      <img :src="avatar()" alt="" class="h-15 w-15 rounded-full" />
      <div class="flex w-full items-center gap-5 font-semibold">
        <div class="flex flex-col gap-2.5">
          <span class="text-lg">{{ conversation.interlocutor.companyName || conversation.interlocutor.name }}</span>
          <span class="text-[#A3A3A3]">{{ t("conversation.replyTime") }}</span>
        </div>
        <button class="ml-auto cursor-pointer rounded-xl border border-[#A3A3A3] px-5 py-2.5">
          {{ t("conversation.sellerProfile") }}
        </button>
      </div>
    </div>
    <div v-if="conversation?.sellerId !== user?.id" class="flex w-full items-center gap-5 bg-[#FAF9F7] px-5 py-2.5">
      <img :src="productInfoPreview(conversation.product)" alt="" class="h-25 w-20 rounded-xl" />
      <div class="flex w-full items-center gap-5 font-semibold">
        <div class="flex flex-col gap-2.5">
          <span class="text-lg">{{ conversation.product.title }}</span>
          <span class="text-[#A3A3A3]">{{ conversation.product.colors }} {{ conversation.product.sizes }}</span>
        </div>
        <div class="ml-auto flex items-center gap-5 px-5 py-2.5">
          <span class="text-xl font-medium">$ {{ conversation.product.price }}</span>
          <router-link
            :to="{ path: `/shop/product/info/${conversation.product.id}` }"
            class="border-b border-black text-sm"
          >
            {{ t("conversation.openItem") }}
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useChatConversation } from "@/widgets/chat-window";
import { productHelper, userAvatar, useUserData } from "@/shared/lib";

const { t } = useI18n();
const { user } = useUserData();
const { conversation } = useChatConversation();
const { productInfoPreview } = productHelper();
const { avatar } = userAvatar(conversation?.value?.interlocutor.avatarUrl);
</script>
