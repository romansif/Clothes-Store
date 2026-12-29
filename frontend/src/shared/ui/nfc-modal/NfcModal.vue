<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useNfcMailMessage } from "@/shared/ui/nfc-modal/index";
import { clearErrorsOnChange } from "@/shared/lib";
import { useNfcFormStore, useNfcModalStore } from "@/shared/ui/nfc-modal/index";
import { UiButton } from "@/shared/ui/button";
import { UiInput } from "@/shared/ui/input";
import { UiProductTextarea } from "@/shared/ui/product-textarea";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const store = useNfcFormStore();
const modal = useNfcModalStore();
const { sendMailMessage, isPending } = useNfcMailMessage();

clearErrorsOnChange(store.form, store.errors);
</script>

<template>
  <BaseModal
    panel-class="flex h-full w-full flex-col gap-10 bg-[#111111] p-8 shadow-xl md:h-fit md:w-150 md:rounded-xl"
    @close="modal.closeNfc()"
  >
    <div class="flex flex-col gap-2.5">
      <h1 class="text-3xl font-bold text-white">{{ t("nfc.title") }}</h1>
      <span class="text-[#b4bacb]">{{ t("nfc.titleHint") }}</span>
    </div>
    <form action="" class="jusityf-center flex flex-1 flex-col gap-10" @submit.prevent="sendMailMessage()">
      <div class="flex flex-col gap-5">
        <div class="flex flex-col gap-2.5">
          <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">{{ t("nfc.name") }}</label>
          <UiInput v-model="store.form.name" variant="forgotPassword" :placeholder="t('nfc.namePh')" :error-message="store.errors.name" />
        </div>
        <div class="flex flex-col gap-2.5">
          <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">{{ t("nfc.email") }}</label>
          <UiInput
            v-model="store.form.email"
            variant="forgotPassword"
            :placeholder="t('nfc.emailPh')"
            :error-message="store.errors.email"
          />
        </div>
      </div>
      <div class="flex flex-col gap-2.5">
        <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">{{ t("nfc.message") }}</label>
        <UiProductTextarea
          v-model="store.form.message"
          class="bg-[#1f1f1f] py-5 font-montserrat text-[#6B6B6B] hover:bg-[#262626] focus:bg-[#262626]"
          :placeholder="t('nfc.messagePh')"
          :error-message="store.errors.message"
          :max-length="100"
        />
      </div>
      <div class="flex items-center justify-between md:justify-start md:gap-5">
        <UiButton :name="t('nfc.sendMessage')" type="submit" tone="inkBase" :loading="isPending" class="rounded-md px-8 py-4 text-base" />
        <UiButton
          :name="t('common.cancel')"
          :disabled="isPending"
          @click.prevent="modal.closeNfc()"
          tone="ink"
          class="rounded-md px-8 py-4 text-base"
        />
      </div>
    </form>
  </BaseModal>
</template>
