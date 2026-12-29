<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useEventListener } from "@vueuse/core";
import { BASE_MODAL_CLASS } from "@/shared/ui/base-modal/base-modal.variants";
import type { BaseModalProps } from "@/shared/ui/base-modal/base-modal.types";

const props = defineProps<BaseModalProps>();

const emit = defineEmits<{ (e: "close"): void }>();

const panel = ref<HTMLElement | null>(null);

useEventListener(window, "keydown", (e: KeyboardEvent) => {
  if (e.key === "Escape") emit("close");
});

onMounted(() => panel.value?.focus());
</script>

<template>
  <div :class="BASE_MODAL_CLASS" @click.self="emit('close')">
    <div ref="panel" role="dialog" aria-modal="true" tabindex="-1" :class="props.panelClass">
      <slot />
    </div>
  </div>
</template>
