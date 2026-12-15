<template>
  <div class="flex flex-col gap-3">
    <textarea
      v-model="model"
      :placeholder="props.placeholder"
      :maxlength="props.maxLength"
      :aria-invalid="!!props.errorMessage"
      :class="[TEXTAREA_CLASS.base, props.errorMessage ? TEXTAREA_CLASS.error : TEXTAREA_CLASS.normal]"
      v-bind="$attrs"
    />
    <div class="flex items-start gap-3">
      <span v-if="props.errorMessage" role="alert" class="text-xs text-red-600">
        {{ t(props.errorMessage) }}
      </span>
      <span class="ml-auto shrink-0 text-xs font-medium text-[#A3A3A3]">{{ length }} / {{ props.maxLength }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { TEXTAREA_CLASS } from "./product-textarea.variants";
import type { ProductTextareaProps } from "./product-textarea.types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ProductTextareaProps>(), {
  placeholder: "",
  errorMessage: "",
  maxLength: 400,
});

const model = defineModel<string>({
  default: "",
});

const length = computed(() => model.value.length);

const { t } = useI18n();
</script>
