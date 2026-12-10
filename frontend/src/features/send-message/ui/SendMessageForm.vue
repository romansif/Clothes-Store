<template>
  <form
    class="flex shrink-0 flex-col gap-3 border-t border-[#A3A3A3] bg-white p-5"
    @submit.prevent="sendMessage(conversationId)"
  >
    <AttachedPreviews :previews="previews" @remove="remove" />
    <div class="flex items-end gap-5">
      <button
        type="button"
        class="flex cursor-pointer items-center rounded-xl border border-[#A3A3A3] px-1.5 py-0.5 disabled:opacity-40"
        @click="openImageFiles"
      >
        <img :src="paperclip" alt="" class="h-10 w-10" />
      </button>
      <input
        :ref="
          (el) => {
            fileInput = el as HTMLInputElement;
          }
        "
        type="file"
        accept="image/*"
        multiple
        class="hidden"
        @change="onSelected"
      />
      <textarea
        v-model="sendMessageForm.body"
        type="text"
        :placeholder="t('conversation.messagePh')"
        class="field-sizing-content min-h-11 max-h-30 w-full resize-none rounded-xl
        border border-[#A3A3A3] bg-[#FAF9F7] px-5 py-2.5 outline-none no-scrollbar"
      />
      <button
        type="submit"
        class="cursor-pointer rounded-xl border bg-black px-5 py-2.5 text-white disabled:opacity-40"
        @submit.prevent="sendMessage(conversationId)"
      >
        {{ t("conversation.send") }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useConversationId } from "@/shared/lib";
import { useAttachments, useSendMessage, sendMessageForm } from "@/features/send-message";
import { AttachedPreviews } from "@/features/send-message";

import paperclip from "@/assets/icons/my-products/paperclip.svg";

const conversationId = useConversationId();

const { t } = useI18n();
const { sendMessage } = useSendMessage();
const { previews, fileInput, openImageFiles, onSelected, remove } = useAttachments();
</script>
