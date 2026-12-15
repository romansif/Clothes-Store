<template>
  <li :class="[messageLi, side]">
    <div :class="['flex flex-col gap-1.5', side]">
      <ul
        v-if="props.message.images.length"
        :class="['flex flex-wrap gap-2.5', isMine ? 'justify-end' : 'justify-start']"
      >
        <li v-for="(image, index) in props.message.images" :key="image">
          <img
            :src="messageImages(image)"
            alt=""
            class="h-35 w-30 cursor-pointer rounded-xl object-cover"
            @click="emit('toggleMessagePhotos', props.message.images, index)"
          />
        </li>
      </ul>
      <span v-if="props.message.body.length" :class="[messageBody, variant]">
        {{ props.message.body }}
      </span>
    </div>
    <span :class="messageTime">
      {{ props.message.time_created_at }}
      <span v-if="props.message.readAt">
        {{ t("conversation.read") }}
      </span>
    </span>
  </li>
</template>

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
