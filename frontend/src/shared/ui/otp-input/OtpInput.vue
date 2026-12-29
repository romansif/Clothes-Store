<script setup lang="ts">
import { onMounted, ref } from "vue";
import { addCode, otpInput, type OtpInputProps, type OtpInputEmits } from "@/shared/ui/otp-input";

const props = withDefaults(defineProps<OtpInputProps>(), {
 length: 6
})

const emit = defineEmits<OtpInputEmits>();

const model = defineModel<string>({ default: "" });

const inputs = ref<HTMLInputElement[]>([]);

const { onFocus, onInput, onKeydown, focusAt, onPaste } = addCode({
  inputs,
  model,
  length: () => props.length,
  onComplete: (code) => emit("complete", code),
})

const focus = () => focusAt(model.value.length);

const clear = () => {
  model.value = "";
  focusAt(0);
};

onMounted(() => {
  if (props.autofocus) focus();
});

defineExpose({ focus, clear });
</script>

<template>
  <label class="flex justify-center gap-2.5 sm:gap-5" @paste.prevent="onPaste">
    <input
        v-for="(_, i) in props.length"
        :key="i"
        :ref="(el) => (inputs[i] = el as HTMLInputElement)"
        :value="model[i] ?? ''"
        :disabled="props.disabled"
        type="text"
        inputmode="numeric"
        maxlength="1"
        :autocomplete="i === 0 ? 'one-time-code' : 'off'"
        :class="[otpInput, props.errorMessage ? 'ring-2 ring-red-500' : '' ]"
        @input="onInput(i, $event)"
        @keydown="onKeydown(i, $event)"
        @focus="onFocus(i)"
    />
  </label>
</template>