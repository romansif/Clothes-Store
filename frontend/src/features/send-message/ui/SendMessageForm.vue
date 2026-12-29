<script setup lang="ts">
import { useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";
import { useConversationId } from "@/shared/lib";
import { useAttachments, useSendMessage, useSendMessageFormStore } from "@/features/send-message";
import { AttachedPreviews } from "@/features/send-message";
import { ImageUploads } from "@/shared/ui/image-uploads";

import paperclip from "@/assets/icons/my-products/paperclip.svg";
import { UiButton } from "@/shared/ui/button";

const conversationId = useConversationId();

const { t } = useI18n();
const store = useSendMessageFormStore();
const { sendMessage, isPending } = useSendMessage();
const { onSelected, remove } = useAttachments();

const uploader = useTemplateRef("uploader");
const onPickImage = () => {
  uploader.value?.open();
};
</script>

<template>
  <form class="flex shrink-0 flex-col gap-3 border-t border-[#A3A3A3] bg-white p-3 sm:p-5" @submit.prevent="sendMessage(conversationId)">
    <AttachedPreviews :previews="store.previews" @remove="remove" />
    <div class="flex items-end gap-2 sm:gap-5">
      <button
        type="button"
        :aria-label="t('aria.changeAvatar')"
        class="flex shrink-0 cursor-pointer items-center rounded-xl border border-[#A3A3A3] px-1 py-0.5 disabled:opacity-40 sm:px-1.5"
        @click="onPickImage()"
      >
        <img :src="paperclip" alt="" loading="lazy" class="h-9 w-9 sm:h-10 sm:w-10" />
      </button>
      <label class="flex w-full flex-col">
        <ImageUploads ref="uploader" @change="onSelected" />
        <textarea
          v-model="store.form.body"
          :placeholder="t('conversation.messagePh')"
          class="no-scrollbar field-sizing-content max-h-30 min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-[#A3A3A3] bg-[#FAF9F7] px-4 py-2.5 text-base outline-none sm:px-5"
        />
      </label>
      <UiButton
        type="submit"
        :name="t('conversation.send')"
        tone="ink"
        :loading="isPending"
        class="w-fit shrink-0 rounded-xl px-4 py-2.5 sm:px-5"
      />
    </div>
  </form>
</template>
