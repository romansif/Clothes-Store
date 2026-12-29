<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useNfcModalStore } from "@/shared/ui/nfc-modal";
import { useUserData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const modal = useNfcModalStore();
const { user } = useUserData();

const INFO = [
  { name: "info.contacts.address", text: "info.contacts.companyAddress" },
  { name: "info.contacts.phone", text: "info.contacts.companyPhone" },
  { name: "info.contacts.email", text: "info.contacts.companyEmail" },
  { name: "info.contacts.hoursWors", text: "info.contacts.mn-fr&st-sn" },
];

const SOCIAL_MEDIA = [{ name: "info.contacts.telegram" }, { name: "info.contacts.whatsApp" }, { name: "info.contacts.Instagram" }];
</script>

<template>
  <div class="flex flex-col gap-15 px-10 py-10 md:px-11 lg:px-12">
    <div class="flex flex-col gap-5">
      <h1 class="text-3xl font-extrabold md:text-6xl">{{ t("footer.contacts") }}</h1>
      <div class="flex items-center justify-between">
        <p class="w-60 text-xl font-medium text-[#6B6B6B] sm:w-120 md:w-180">{{ t("info.contacts.contactsHint") }}</p>
        <UiButton
          v-if="user?.role !== 'Seller'"
          :name="t('footer.nfc')"
          variant="nearField"
          @click="modal.openNfc()"
          tone="info"
          class="hidden w-fit px-8 py-4 lg:flex"
        />
      </div>
    </div>
    <ul class="grid grid-cols-1 gap-5 border-b border-white/30 pb-15 sm:grid-cols-2 xl:grid-cols-4">
      <li
        v-for="item in INFO"
        :key="item.name"
        class="flex min-h-35 max-w-85 flex-col gap-2.5 rounded-xl border border-white/30 p-5 lg:px-10 lg:py-5"
      >
        <span class="text-lg font-semibold text-[#6B6B6B]">
          {{ t(item.name) }}
        </span>
        <h2 class="w-54 font-montserrat text-xl">
          {{ t(item.text) }}
        </h2>
      </li>
    </ul>
    <div class="flex flex-col items-center gap-10 sm:items-start lg:flex-row lg:items-center lg:justify-between">
      <p class="w-60 text-xl font-medium text-[#6B6B6B] md:w-176">{{ t("info.contacts.socialMedia") }}</p>
      <ul class="flex flex-wrap items-center gap-5">
        <li v-for="item in SOCIAL_MEDIA" :key="item.name">
          <UiButton :name="t(item.name)" tone="info" class="px-6 py-3 font-medium" />
        </li>
      </ul>
    </div>
  </div>
</template>
