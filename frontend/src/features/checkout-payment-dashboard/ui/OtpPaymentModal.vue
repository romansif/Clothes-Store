<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useOtpPaymentStore } from "@/features/checkout-payment-dashboard";
import { BaseModal } from "@/shared/ui/base-modal";
import { UiButton } from "@/shared/ui/button";

import { OtpInput } from "@/shared/ui/otp-input";
import {useUserData} from "@/shared/lib";

const props = defineProps<{
  sentTo: string | undefined,
  isPending: boolean;
}>();

const emit = defineEmits<{
  confirm: [code: string];
  close: [];
}>();

const { t } = useI18n()
const store = useOtpPaymentStore()
const { user } = useUserData()
</script>

<template>
  <BaseModal panel-class="flex w-full h-full flex-col gap-15 bg-[#111111] p-8 sm:gap-10 md:w-150 md:h-fit md:rounded-xl" @close="emit('close')">
    <div class="flex flex-col gap-5 sm:gap-2.5">
      <div class="flex flex-col text-3xl font-bold">
        <h1 class="text-white">{{ t("checkout.otp.title") }}</h1>
      </div>
      <span class="text-[#b4bacb]">{{ t("checkout.otp.sent", { email: user?.email }) }}</span>
    </div>
    <form class="w-full flex flex-1 flex-col justify-center items-center gap-10 sm:gap-5">
      <label class="text-xs font-semibold tracking-wider text-[#b4bacb] uppercase">
        {{ t("checkout.otp.codeLabel") }}
      </label>
      <OtpInput v-model="store.form" :length="6" :disabled="isPending"
                :error-message="store.errors"
                :autofocus="store.form.length > 0"
                @complete="() => emit('confirm', store.form)" />
      <UiButton
          :name="t('checkout.otp.confirm')"
          type="submit"
          tone="inkBase"
          :loading="isPending"
          class="p-4 text-start font-medium rounded-md" />
    </form>
    <div class="flex justify-center">
      <UiButton
          :name="t('checkout.otp.cancel')"
          @click="emit('close')"
          tone="plain"
          class="w-fit rounded-none border-b-2 border-[#7f8696] text-sm font-normal text-[#7f8696]"
      />
    </div>
  </BaseModal>
</template>