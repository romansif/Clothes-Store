<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "@/shared/lib";
import { BUTTON_BASE, BUTTON_TONE_CLASSES } from "./button.variants";
import type { ButtonTone } from "@/shared/ui/button";

defineOptions({ inheritAttrs: false });

const props = defineProps<{
  tone: ButtonTone;
  name: string;
  type?: "button" | "submit" | "reset" | undefined;
}>();

const attrs = useAttrs();

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});

const classes = computed(() => {
  return cn(BUTTON_BASE, BUTTON_TONE_CLASSES[props.tone], attrs.class as string);
});
</script>

<template>
  <button :class="classes" v-bind="restAttrs" :type="props.type">
    <slot>{{ props.name }}</slot>
  </button>
</template>
