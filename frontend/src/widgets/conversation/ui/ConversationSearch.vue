<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useSearchConversationStore } from "@/widgets/conversation";

import search from "@/assets/icons/nav/search.webp";
import reset from "@/assets/icons/delete-close/delete.svg";

const { t } = useI18n();
const store = useSearchConversationStore();
const FILTER = [
  { name: "conversation.filterAll", value: "ALL" },
  { name: "conversation.filterUnread", value: "UNREAD" },
  { name: "conversation.filterOrders", value: "ORDERS" },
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
      <img :src="search" alt="" loading="lazy" class="absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2" />
      <button v-if="store.search.length > 0" type="button" :aria-label="t('aria.close')" @click="store.reset()">
        <img :src="reset" alt="" loading="lazy" class="absolute top-1/2 right-5 h-6.5 w-6.5 -translate-y-1/2" />
      </button>
    </label>
    <ul class="no-scrollbar flex items-center gap-2 overflow-x-auto">
      <li v-for="filter in FILTER" :key="filter.name"
      >
        <button type="button" :aria-label="t('aria.openFilters')" class="cusrsor-pointer shrink-0 cursor-pointer rounded-full
                border border-[#A3A3A3] px-4 py-2 text-center text-sm whitespace-nowrap
                transition duration-400 hover:bg-black hover:text-white sm:px-6 sm:py-2 sm:text-base"
                :class="store.filter === filter.value ? 'bg-black text-white' : ''"
                @click="store.filter = filter.value">
          {{ t(filter.name) }}
        </button>
      </li>
    </ul>
  </div>
</template>
