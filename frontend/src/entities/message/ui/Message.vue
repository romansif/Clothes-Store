<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useMessage, messageBody, messageLi, messageTime } from "@/entities/message";
import type { MessageProps } from "@/entities/message";

const props = defineProps<{
  message: MessageProps;
}>();

const emit = defineEmits<{
  toggleMessagePhotos: [array: string[] | undefined, index: number];
}>();

const { t } = useI18n();
const { isMine, variant, side, messageImages } = useMessage(props.message);
</script>

<template>
  <li :class="[messageLi, side]">
    <div :class="['flex min-w-0 flex-col gap-1.5', side]">
      <div
        v-if="props.message.images.length"
        :class="['grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-5', isMine ? 'justify-end' : 'justify-start']"
      >
        <button
          type="button"
          v-for="(image, index) in props.message.images"
          :key="image"
          :aria-label="t('aria.uploadPhoto')"
          class="h-28 w-24 cursor-pointer rounded-xl object-cover sm:h-35 sm:w-30"
          @click="emit('toggleMessagePhotos', props.message.images, index)"
        >
          <img :src="messageImages(image)" alt="" loading="lazy" />
        </button>
      </div>
      <span v-if="props.message.body.length" :class="[messageBody, variant]">
        {{ props.message.body }}
      </span>
    </div>
    <span :class="messageTime">
      {{ props.message.time_created_at }}
      <span v-if="isMine && props.message.readAt">
        {{ t("conversation.read") }}
      </span>
    </span>
  </li>
</template>
