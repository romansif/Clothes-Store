<template>
  <button :class="classes" v-bind="restAttrs" :type="props.type">
    <slot>{{ props.name }}</slot>
  </button>
</template>

<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "@/shared/lib";
import { BUTTON_BASE, BUTTON_SIZE_CLASSES, BUTTON_TONE_CLASSES, BUTTON_VARIANT_CLASSES } from "./button.variants";
import type { ButtonProps } from "./button.types";

// class и остальные атрибуты забираем сами, чтобы class можно было объединить с базой
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ButtonProps>(), {
  name: "",
  type: "button",
  tone: "ink",
  size: "md",
  grow: false,
  block: false,
});

const attrs = useAttrs();

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});

const classes = computed(() => {
  if (props.variant) return cn(BUTTON_VARIANT_CLASSES[props.variant], attrs.class as string);

  return cn(
    BUTTON_BASE,
    BUTTON_TONE_CLASSES[props.tone],
    BUTTON_SIZE_CLASSES[props.size],
    props.grow && "hover:scale-105",
    props.block && "w-full",
    attrs.class as string, // класс снаружи побеждает любые конфликтующие классы базы
  );
});
</script>
