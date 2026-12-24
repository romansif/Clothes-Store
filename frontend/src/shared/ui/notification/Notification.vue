<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useBaseModals, notifyClass, notifyBoxClass, notifyItemsClass } from "@/shared/ui/notification";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const { message, image, closeNotify } = useBaseModals();
</script>

<template>
  <div :class="notifyClass" @click.self="closeNotify">
    <div :class="notifyBoxClass">
      <div :class="notifyItemsClass">
        <img v-if="image?.url" :src="image.url" alt="" loading="lazy" class="h-10 w-10 shrink-0 object-contain" />
        <div v-if="message" class="flex min-w-0 flex-col gap-1">
          <h2 class="text-lg leading-snug font-medium wrap-break-word">
            {{ t(message?.title) }}
          </h2>
          <p class="text-sm font-normal wrap-break-word text-white/70">
            {{ t(message.text) }}
          </p>
        </div>
      </div>
      <UiButton
        name=""
        @click="closeNotify"
        tone="plain"
        class="absolute top-3 right-3 flex h-7 w-7 items-center justify-center text-white/60"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </UiButton>
    </div>
  </div>
</template>
