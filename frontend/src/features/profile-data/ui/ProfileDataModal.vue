<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserData, userAvatar } from "@/shared/lib";
import { useProfileModalStore } from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { ConfidentialityData } from "@/entities/profile";
import { UpdateProfileForm } from "@/features/profile-data";
import { BaseModal } from "@/shared/ui/base-modal";

import not_avatar from "@/assets/icons/nav/default-avatar.webp";
import pencil from "@/assets/icons/profile/pencil.svg";

const { t } = useI18n();
const store = useProfileModalStore();
const { user } = useUserData();
const { avatar } = userAvatar();
</script>

<template>
  <BaseModal panel-class="no-scrollbar flex h-full w-full flex-col overflow-y-auto bg-white p-5" @close="store.toggleConfidentialityData()">
    <div class="flex flex-col gap-2 border-b pb-4">
      <UiButton
        :name="t('common.exit')"
        @click="store.toggleConfidentialityData()"
        tone="gold"
        class="ml-auto flex h-fit w-fit px-10 py-2 text-start text-xs font-medium sm:hidden"
      />
      <div class="flex items-center">
        <h1 class="text-2xl font-bold">{{ t("profile.modal.confidentiality") }}</h1>
        <UiButton
          :name="t('common.exit')"
          @click="store.toggleConfidentialityData()"
          tone="gold"
          class="ml-auto flex h-fit w-fit px-10 py-2 text-start text-xs font-medium sm:hidden"
        />
      </div>
      <span class="text-sm text-[#6B6B6B]">{{ t("profile.modal.confidentialityHint") }}</span>
    </div>
    <div class="grid gap-10 py-10 xl:grid-cols-[minmax(22rem,3fr)_6fr]">
      <div class="flex flex-col gap-10 font-montserrat text-lg font-semibold">
        <button
          type="button"
          :aria-label="t('aria.changeAvatar')"
          class="group relative hidden w-full overflow-hidden xl:flex"
          @click="store.toggleAvatar()"
        >
          <img
            :src="user ? avatar() : not_avatar"
            alt=""
            loading="eager"
            class="w-full bg-white object-cover transition duration-300 group-hover:scale-110"
          />
          <span
            class="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <img :src="pencil" alt="" loading="lazy" class="absolute right-2.5 bottom-2.5 h-10 w-10" />
          </span>
        </button>
        <ConfidentialityData :user="user" />
      </div>
      <div class="flex flex-col gap-10 font-medium">
        <UpdateProfileForm />
      </div>
    </div>
  </BaseModal>
</template>
