<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "@/shared/lib";
import { type SpinnerVariants, UiSpinner } from "@/shared/ui/spinner";
import { BUTTON_BASE, BUTTON_TONE_CLASSES } from "./button.variants";
import type { ButtonTone } from "@/shared/ui/button";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    tone: ButtonTone;
    name: string;
    type?: "button" | "submit" | "reset" | undefined;
    icon?: string;
    size?: SpinnerVariants;
    loading?: boolean;
  }>(),
  {
    icon: "svg-spinners:ring-resize",
    size: "md",
    loading: false,
  },
);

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
  <button :class="classes" v-bind="restAttrs" :type="props.type" :disabled="props.loading">
    <div v-if="props.loading" class="flex items-center justify-center">
      <UiSpinner :icon="props.icon" :size="props.size" />
    </div>
    <slot v-else>{{ props.name }}</slot>
  </button>
</template>
