<template>
  <div class="flex flex-col gap-3">
    <input
      v-model="model"
      :class="[INPUT_VARIANT_CLASSES[props.variant], props.errorMessage ? INPUT_ERROR_CLASS : '']"
      v-bind="$attrs"
      :maxlength="props.maxLength"
    />
    <div v-if="props.errorMessage && props.maxLength" class="flex">
      <span class="text-xs text-red-600">{{ props.errorMessage }}</span>
      <span class="ml-auto shrink-0 text-xs font-medium text-[#A3A3A3]">
        {{ currentLength }} / {{ maxLength }}
      </span>
    </div>
    <span v-else-if="props.errorMessage" class="text-xs text-red-600">{{ t(props.errorMessage) }}</span>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useInput, INPUT_VARIANT_CLASSES, INPUT_ERROR_CLASS } from "@/shared/ui/input";
import type { InputProps } from "@/shared/ui/input";

const props = withDefaults(defineProps<InputProps>(), {
  variant: "auth",
});

const model = defineModel<string | number>();

const { t } = useI18n()
const { currentLength } = useInput(model);
</script>
