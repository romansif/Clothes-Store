<template>
  <form class="flex flex-col items-center gap-2.5">
    <label class="flex flex-col">
      <span class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t("auth.forgotPasswordForm.code") }}
      </span>
      <div class="flex justify-center gap-2.5 sm:gap-5" @paste.prevent="onPaste">
        <input
          v-for="(_, i) in otpCode.length"
          :key="i"
          :ref="(el) => (store.inputs[i] = el as HTMLInputElement)"
          :value="store.verifyCodeForm.otpCode[i] ?? ''"
          type="text"
          inputmode="numeric"
          maxlength="1"
          :autocomplete="i === 0 ? 'one-time-code' : 'off'"
          class="w-11 rounded-sm bg-[#1f1f1f] px-2 py-4 text-center font-montserrat text-xl text-[#6B6B6B] transition duration-400 outline-none hover:bg-[#262626] focus:bg-[#262626] sm:w-15 sm:px-4 sm:py-5"
          :class="{ 'ring-2 ring-red-500': store.verifyCodeErrors.otpCode }"
          @input="onInput(i, $event)"
          @keydown="onKeydown(i, $event)"
          @focus="onFocus(i)"
        />
      </div>
    </label>
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import { addCode } from "@/features/login-auth/lib/add-code";
import { useResetPasswordFormStore } from "@/entities/login";

const { t } = useI18n();
const store = useResetPasswordFormStore();
const { onKeydown, onPaste, onFocus, onInput, focusAt, otpCode } = addCode();

defineExpose({ focus: () => focusAt(store.verifyCodeForm.otpCode.length) });

clearErrorsOnChange(store.verifyCodeForm, store.verifyCodeErrors);
</script>
