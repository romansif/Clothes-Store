<script setup lang="ts">
import { useTemplateRef } from "vue";
import { useI18n } from "vue-i18n";
import { userAvatar } from "@/shared/lib";
import { useChangeAvatar } from "@/features/profile-change-avatar";
import { useProfileModalStore } from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { ImageUploads } from "@/shared/ui/image-uploads";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const profileModal = useProfileModalStore();
const { avatar } = userAvatar();
const { changeAvatar, isPending } = useChangeAvatar();

const uploader = useTemplateRef("uploader");
const onPickImage = () => {
  uploader.value?.open();
};
</script>

<template>
  <BaseModal
    panel-class="flex h-full w-full items-center justify-center bg-white sm:h-fit sm:w-115 sm:rounded-2xl"
    @close="profileModal.toggleAvatar"
  >
    <div class="flex flex-col items-center justify-center gap-12 py-8 sm:gap-6">
      <h2 class="text-center text-2xl font-bold">{{ t("profile.clickAvatar") }}</h2>
      <button
        type="button"
        :aria-label="t('aria.changeAvatar')"
        class="h-45 w-45 rounded-full bg-white object-cover transition duration-300 group-hover:scale-110 sm:h-35 sm:w-35"
        @click="onPickImage()"
      >
        <img :src="avatar()" alt="" loading="eager" />
      </button>
      <UiButton
        :name="t('common.confirm')"
        tone="ink"
        :loading="isPending"
        class="px-8 py-3.5 text-start"
        @click="profileModal.toggleAvatar()"
      />
      <ImageUploads ref="uploader" @change="(e) => changeAvatar(e)" />
    </div>
  </BaseModal>
</template>
