<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { Icon } from "@iconify/vue";
import { spinnerVariants } from "@/shared/ui/spinner";
import type { SpinnerVariants } from "@/shared/ui/spinner";

const props = withDefaults(
    defineProps<{
      icon?: string;
      size?: SpinnerVariants;
    }>(),
    {
      icon: "svg-spinners:ring-resize",
      size: "md",
    }
);

const { t } = useI18n()
</script>

<template>
  <Icon :icon="props.icon" :class="spinnerVariants[props.size]" role="status" :aria-label="t('common.loading')" />
</template>
