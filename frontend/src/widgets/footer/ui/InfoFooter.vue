<script setup lang="ts">
import { useI18n } from "vue-i18n";

import policy from "@/assets/icons/footer/privacy-policy.svg";

const { t } = useI18n();
</script>

<template>
  <footer class="flex items-center justify-between gap-2.5 border-t border-white/30 p-4 font-[Montserrat] text-[#6B6B6B] md:p-5 lg:p-6">
    <div class="flex items-center gap-2.5">
      <img :src="policy" alt="" loading="lazy" />
      <span>{{ t("brand.name") }}</span>
    </div>
    <span class="hidden sm:flex">{{ t("info.privacyPolicy") }}</span>
  </footer>
</template>
