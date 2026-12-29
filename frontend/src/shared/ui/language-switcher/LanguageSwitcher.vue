<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { setLocale } from "@/shared/i18n";
import {
  useSwitcher,
  LANGUAGES,
  LANGUAGE_SWITCHER,
  LANGUAGE_ANIMATION,
  LANGUAGE_BUTTON
} from "@/shared/ui/language-switcher/index";

const { locale } = useI18n();
const { indicatorStyle } = useSwitcher();
</script>

<template>
  <div
    :class="LANGUAGE_SWITCHER"
  >
    <span
      :class="LANGUAGE_ANIMATION"
      :style="indicatorStyle"
    />

    <button
      v-for="lang in LANGUAGES"
      :key="lang.code"
      type="button"
      :class="[LANGUAGE_BUTTON, locale === lang.code ? 'text-white' : 'text-black' ]"
      @click="setLocale(lang.code)"
    >
      {{ lang.label }}
    </button>
  </div>
</template>
