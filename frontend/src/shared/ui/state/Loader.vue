<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { loaderBoxVariantClass, loaderItemsClass, loaderSectionClass } from "@/shared/ui/state/state.variants";
import type { LoaderVariant } from "@/shared/ui/state";

import spinner from "@/assets/icons/loading/spinner.svg";

const props = defineProps<{
  variant: LoaderVariant;
}>();

const { t } = useI18n();
</script>

<template>
  <div :class="loaderSectionClass">
    <div :class="loaderBoxVariantClass[props.variant]">
      <div :class="loaderItemsClass">
        <img :src="spinner" alt="" loading="lazy" class="h-12 w-12" />
        <p class="font-medium text-[#4b5563]">{{ t("common.loading") }}</p>
      </div>
    </div>
  </div>
</template>
