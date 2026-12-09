<template>
  <form class="flex shrink-0 flex-col gap-3 border-t border-[#A3A3A3] bg-white p-5">
    <div class="flex items-center gap-5">
      <button class="flex items-center border border-[#A3A3A3] rounded-xl px-1.5 py-0.5 cursor-pointer">
        <img :src="paperclip" alt="" class="w-10 h-10">
      </button>
      <input type="text"
             :placeholder="t('conversation.sendMessage')"
             class="bg-[#FAF9F7] border border-[#A3A3A3] px-5 py-2.5 w-full rounded-xl outline-none">
      <button class="border bg-black text-white px-5 py-2.5 rounded-xl cursor-pointer">
        {{ t("conversation.send" )}}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

import paperclip from "@/assets/icons/my-products/paperclip.svg"

const { t } = useI18n()
</script>

