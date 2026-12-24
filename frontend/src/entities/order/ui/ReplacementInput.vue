<script setup lang="ts">
import { useReplacementInput } from "@/entities/order/lib/use-replacement-input";
import { BASE_REPLACEMENT_INPUT_CLASS, REPLACEMENT_INPUT_CLASSES } from "@/entities/order/model/replacement-input.variants";
import type { ReplacementInputProps } from "@/entities/order";

const props = defineProps<ReplacementInputProps>();

const model = defineModel<string | number>();

const { isChecked } = useReplacementInput(model, props);
</script>

<template>
  <label :class="[BASE_REPLACEMENT_INPUT_CLASS, isChecked ? REPLACEMENT_INPUT_CLASSES.checked : REPLACEMENT_INPUT_CLASSES.default]">
    <input v-model="model" type="radio" :value="props.value" class="h-5 w-5 accent-black" v-bind="$attrs" />
    <span class="text-xl md:text-base">{{ props.name }}</span>
  </label>
</template>
