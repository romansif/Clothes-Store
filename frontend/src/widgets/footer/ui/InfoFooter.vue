<template>
  <footer
    class="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between border-t border-white/30 p-4 font-[Montserrat] text-[#A3A3A3] md:p-5 lg:p-6"
  >
    <div class="flex items-center gap-2.5">
      <img :src="policy" alt="" />
      <span>{{ t("brand.name") }}</span>
    </div>
    <span>{{ t("info.privacyPolicy") }}</span>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";

import policy from "@/assets/icons/footer/privacy-policy.svg";

const { t } = useI18n();
</script>
