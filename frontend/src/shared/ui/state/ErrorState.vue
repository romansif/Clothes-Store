<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import {
  buttonBoxClass,
  stateBoxMessageClass,
  stateBoxVariantClass,
  stateRouteClass,
  stateSectionClass,
  stateTextClass,
  stateTitleClass,
} from "@/shared/ui/state/state.variants";
import { errorImage, errorStateMessage, stateLink } from "@/shared/ui/state/state-messages";
import { UiButton } from "@/shared/ui/button";
import type { StateVariant } from "@/shared/ui/state";

const props = defineProps<{
  variant: StateVariant;
  loading: boolean;
}>();

const emit = defineEmits<{
  reload: [];
}>();

const { t } = useI18n();
const link = computed(() => stateLink[props.variant]);
</script>

<template>
  <section :class="stateSectionClass">
    <div :class="stateBoxVariantClass[props.variant]">
      <img :src="errorImage" alt="" loading="lazy" />
      <div :class="stateBoxMessageClass">
        <h1 :class="stateTitleClass">{{ t(errorStateMessage[props.variant].title) }}</h1>
        <p :class="stateTextClass">{{ t(errorStateMessage[props.variant].text) }}</p>
      </div>
      <div :class="buttonBoxClass">
        <UiButton
          :name="t('common.reload')"
          @click="emit('reload')"
          tone="ink"
          class="flex w-40 items-center gap-2 px-5 py-2 text-xl font-normal"
        >
          <span :class="{ 'animate-[spin_0.5s_linear_infinite]': props.loading }">↻</span>
          <span>{{ t("common.reload") }}</span>
        </UiButton>
        <router-link v-if="link" :to="{ name: link.name }" aria-label="t('nav.shop')" :class="stateRouteClass[props.variant]">
          <UiButton :name="t(link.label)" tone="inkOutline" class="w-38 py-2 text-xl font-normal" />
        </router-link>
      </div>
    </div>
  </section>
</template>
