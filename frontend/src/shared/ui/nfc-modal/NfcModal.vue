<template>
  <div
    @click="closeNfc"
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
  >
    <div
      @click.stop
      class="flex h-full w-full flex-col gap-10 bg-[#111111] p-8 shadow-xl md:h-fit md:w-150 md:rounded-xl"
    >
      <div class="flex flex-col gap-2.5">
        <h1 class="text-3xl font-bold text-white">{{ t("nfc.title") }}</h1>
        <span class="text-[#b4bacb]">{{ t("nfc.titleHint") }}</span>
      </div>
      <form action="" class="flex flex-col gap-5 sm:gap-10" @submit.prevent="sendMailMessage()">
        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2.5">
            <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">{{ t("nfc.name") }}</label>
            <UiInput
              v-model="nfcForm.name"
              variant="forgotPassword"
              :placeholder="t('nfc.namePh')"
              :error-message="nfcFormErrorMessages.name"
            />
          </div>
          <div class="flex flex-col gap-2.5">
            <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">{{ t("nfc.email") }}</label>
            <UiInput
              v-model="nfcForm.email"
              variant="forgotPassword"
              :placeholder="t('nfc.emailPh')"
              :error-message="nfcFormErrorMessages.email"
            />
          </div>
        </div>
        <div class="flex flex-col gap-2.5">
          <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">{{ t("nfc.message") }}</label>
          <UiProductTextarea
            v-model="nfcForm.message"
            class="font-montserrat bg-[#1f1f1f] py-5 text-[#A3A3A3] hover:bg-[#262626] focus:bg-[#262626]"
            :placeholder="t('nfc.messagePh')"
            :error-message="nfcFormErrorMessages.message"
            :max-length="100"
          />
        </div>
        <div class="flex items-center justify-between md:justify-start md:gap-5">
          <UiButton :name="t('nfc.sendMessage')" tone="white" size="lg" class="py-4" type="submit" />
          <UiButton
            :name="t('common.cancel')"
            tone="inkOutline"
            size="lg"
            class="py-4 text-white"
            @click="closeNfc()"
          />
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useNfcMailMessage } from "@/shared/api";
import { refClearErrorsOnChange } from "@/shared/lib";
import { closeNfc, nfcForm, nfcFormErrorMessages } from "@/shared/ui/nfc-modal";
import { UiButton } from "@/shared/ui/button";
import { UiInput } from "@/shared/ui/input";
import { UiProductTextarea } from "@/shared/ui/product-textarea";

const { t } = useI18n();
const { sendMailMessage } = useNfcMailMessage();

refClearErrorsOnChange(nfcForm, nfcFormErrorMessages);
</script>
