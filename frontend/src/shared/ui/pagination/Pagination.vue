<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { usePaginationStore } from "@/shared/model";
import { usePagination } from "@/shared/ui/pagination/index";

import right from "@/assets/icons/arrows/arrow-right.svg";
import left from "@/assets/icons/arrows/arrow-left.svg";

const props = defineProps<{
  totalPages: number;
}>();

const { t } = useI18n();
const pagination = usePaginationStore();
const items = computed(() => usePagination(pagination.page, props.totalPages));
</script>

<template>
  <nav v-if="props.totalPages > 1" class="grid grid-cols-[1fr_auto_1fr] items-center backdrop-blur">
    <button
      type="button"
      :aria-label="t('aria.prevPage')"
      class="flex h-10 w-10 items-center justify-center rounded-lg border border-[#dedede] bg-white"
      :class="pagination.page > 1 ? 'cursor-pointer' : 'invisible'"
      @click="pagination.prevPage()"
    >
      <img :src="left" alt="" loading="lazy" class="w-5" />
    </button>
    <div class="hidden items-center gap-2 sm:flex">
      <template v-for="item in items" :key="item">
        <span v-if="item === '...'" class="px-1 text-gray-400 select-none">…</span>
        <button
          v-else
          type="button"
          :aria-current="pagination.page === item ? 'page' : undefined"
          :class="[
            'h-10 min-w-10 rounded-lg px-3 font-medium tabular-nums transition duration-300',
            pagination.page === item ? 'bg-black text-white' : 'cursor-pointer text-black hover:bg-neutral-200',
          ]"
          @click="pagination.setPage(item)"
        >
          {{ item }}
        </button>
      </template>
    </div>
    <div class="flex items-center sm:hidden">
      <span>{{ pagination.page }} {{ t("nav.from") }} {{ props.totalPages }}</span>
    </div>
    <button
      type="button"
      :aria-label="t('aria.nextPage')"
      class="flex h-10 w-10 items-center justify-center justify-self-end rounded-lg border border-[#dedede] bg-white"
      :class="pagination.page < props.totalPages ? 'cursor-pointer' : 'invisible'"
      @click="pagination.nextPage()"
    >
      <img :src="right" alt="" loading="lazy" class="w-5" />
    </button>
  </nav>
</template>
