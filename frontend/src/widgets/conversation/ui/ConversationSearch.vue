<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useSearchConversationStore } from "@/widgets/conversation";

import search from "@/assets/icons/nav/search.webp";

const { t } = useI18n();
const store = useSearchConversationStore()
const FILTER = [
  { name: "conversation.filterAll", value: "ALL" },
  { name: "conversation.filterUnread", value: "Unread" },
  { name: "conversation.filterOrders", value: "Orders" },
];
</script>

<template>
  <div class="flex flex-col gap-4 border-b border-[#A3A3A3] p-4 lg:p-5">
    <label class="relative">
      <input
          v-model="store.search"
          type="text"
          :placeholder="t('conversation.searchPh')"
          class="w-full rounded-xl border border-[#A3A3A3] bg-[#FAF9F7] py-2.5 pr-5 pl-13 text-base outline-none"
      />
      <img :src="search" alt="" loading="eager" class="absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2" />
    </label>
    <ul class="no-scrollbar flex items-center gap-2 overflow-x-auto">
      <li
        v-for="filter in FILTER"
        :key="filter.name"
        class="shrink-0 cursor-pointer rounded-full border border-[#A3A3A3] px-4 py-2 text-center text-sm whitespace-nowrap sm:px-5 sm:py-2.5 sm:text-base"
      >
        {{ t(filter.name) }}
      </li>
    </ul>
  </div>
</template>
