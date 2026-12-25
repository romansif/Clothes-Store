<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useChatConversation } from "@/widgets/chat-window";
import { productHelper, userAvatar, useUserData } from "@/shared/lib";
import { ROUTES } from "@/shared/routes";

const { t } = useI18n();
const { user } = useUserData();
const { conversation } = useChatConversation();
const { productInfoPreview } = productHelper();
const { avatar } = userAvatar(conversation?.value?.interlocutor.avatarUrl);
</script>

<template>
  <header v-if="conversation" class="flex shrink-0 flex-col border-b border-[#A3A3A3]">
    <div class="flex w-full items-center gap-3 border-b border-[#A3A3A3] p-3 sm:gap-5 sm:p-5">
      <router-link :to="{ name: 'conversation' }" class="shrink-0 lg:hidden" aria-label="Back">
        <svg
          viewBox="0 0 24 24"
          class="h-6 w-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </router-link>
      <img :src="avatar()" alt="" loading="eager" class="h-12 w-12 shrink-0 rounded-full sm:h-15 sm:w-15" />
      <div class="flex min-w-0 flex-1 items-center gap-3 font-semibold sm:gap-5">
        <div class="flex min-w-0 flex-col gap-1.5">
          <span class="truncate text-base sm:text-lg">
            {{ conversation.interlocutor.companyName || conversation.interlocutor.name }}
          </span>
          <span class="truncate text-sm text-[#6B6B6B] sm:text-base">{{ t("conversation.replyTime") }}</span>
        </div>
        <button
          type="button"
          class="ml-auto shrink-0 cursor-pointer rounded-xl border border-[#A3A3A3] px-3 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-base"
        >
          {{ t("conversation.sellerProfile") }}
        </button>
      </div>
    </div>
    <div v-if="conversation?.sellerId !== user?.id" class="flex w-full items-center gap-3 bg-[#FAF9F7] px-3 py-2.5 sm:gap-5 sm:px-5">
      <img
        :src="productInfoPreview(conversation.product)"
        alt=""
        loading="lazy"
        class="h-16 w-13 shrink-0 rounded-xl object-cover sm:h-25 sm:w-20"
      />
      <div class="flex min-w-0 flex-1 items-center gap-3 font-semibold sm:gap-5">
        <div class="flex min-w-0 flex-col gap-1.5 sm:gap-2.5">
          <span class="truncate text-base sm:text-lg">{{ conversation.product.title }}</span>
          <span class="truncate text-sm text-[#6B6B6B] sm:text-base">
            {{ conversation.product.colors }} {{ conversation.product.sizes }}
          </span>
        </div>
        <div class="ml-auto flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-2.5">
          <span class="text-lg font-medium sm:text-xl">$ {{ conversation.product.price }}</span>
          <router-link :to="{ name: ROUTES.productDetails, params: { id: conversation.product.id } }" class="border-b border-black text-sm">
            {{ t("conversation.openItem") }}
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>
