<template>
  <form class="flex justify-center gap-2 sm:gap-8" @paste.prevent="onPaste">
    <input
        v-for="(_, i) in length"
        :key="i"
        :ref="(el) => (inputs[i] = el as HTMLInputElement)"
        :value="model[i] ?? ''"
        type="text"
        inputmode="numeric"
        maxlength="1"
        :autocomplete="i === 0 ? 'one-time-code' : 'off'"
        class="font-dm-sans w-11 rounded-sm bg-[#1f1f1f] px-2 py-4 text-center text-xl text-[#A3A3A3] outline-none transition duration-400 placeholder:text-[#A3A3A3] hover:bg-[#262626] focus:bg-[#262626] sm:w-15 sm:px-4 sm:py-5"
        :class="error ? 'ring-2 ring-red-500' : ''"
        @input="onInput(i, $event)"
        @keydown="onKeydown(i, $event)"
        @focus="onFocus(i, $event)"
    />
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";

const props = withDefaults(
    defineProps<{ length?: number; error?: boolean; disabled?: boolean }>(),
    { length: 6, error: false, disabled: false },
);

const emit = defineEmits<{ complete: [code: string] }>();

// одна переменная на все поля: "123456"
const model = defineModel<string>({ default: "" });

const inputs = ref<HTMLInputElement[]>([]);

const focusAt = (i: number) => inputs.value[Math.max(0, Math.min(i, props.length - 1))]?.focus();

const setCode = (value: string) => {
  model.value = value;
  if (value.length === props.length) emit("complete", value);
};

const onInput = (i: number, event: Event) => {
  const el = event.target as HTMLInputElement;
  const digit = el.value.replace(/\D/g, "").slice(-1);

  if (digit) {
    // записываем цифру в позицию i и идём в следующее поле
    setCode(model.value.slice(0, i) + digit + model.value.slice(i + 1));
    el.value = digit;
    focusAt(i + 1);
  } else {
    // стёрли цифру (или ввели букву): убираем символ, остальные сдвигаются
    setCode(model.value.slice(0, i) + model.value.slice(i + 1));
    el.value = model.value[i] ?? "";
  }
};

const onKeydown = (i: number, event: KeyboardEvent) => {
  if (event.key === "Backspace" && !model.value[i] && i > 0) {
    // поле пустое: стираем предыдущую цифру и возвращаемся назад
    event.preventDefault();
    setCode(model.value.slice(0, i - 1) + model.value.slice(i));
    focusAt(i - 1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    focusAt(i - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    focusAt(i + 1);
  }
};

const onFocus = (i: number, event: FocusEvent) => {
  // нельзя прыгнуть в пустое поле через пропуск: ведём в первое свободное
  if (i > model.value.length) {
    focusAt(model.value.length);
    return;
  }
  (event.target as HTMLInputElement).select();
};

const onPaste = (event: ClipboardEvent) => {
  const digits = (event.clipboardData?.getData("text") ?? "").replace(/\D/g, "").slice(0, props.length);
  if (!digits) return;
  setCode(digits);
  focusAt(digits.length);
};

defineExpose({ focus: () => focusAt(model.value.length) });
</script>