<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)] font-montserrat" @click.self="emit('close')">
    <div ref="panel" role="dialog" aria-modal="true" tabindex="-1" :class="props.panelClass">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useEventListener } from "@vueuse/core";

const props = defineProps<{
  panelClass?: string;
}>();

const emit = defineEmits<{ (e: "close"): void }>();

const panel = ref<HTMLElement | null>(null);

useEventListener(window, "keydown", (e: KeyboardEvent) => {
  if (e.key === "Escape") emit("close");
});

onMounted(() => panel.value?.focus());
</script>
