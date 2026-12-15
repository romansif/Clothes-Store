<template>
  <div
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
    @click="toggleAvatar"
  >
    <div @click.stop class="flex items-center justify-center h-full w-full bg-white sm:w-115 sm:rounded-2xl sm:h-fit">
      <div class="flex flex-col items-center justify-center gap-12 py-8 sm:gap-6">
        <h2 class="text-center text-2xl font-bold">{{ t("profile.clickAvatar") }}</h2>
        <img
            :src="avatar()"
            alt=""
            class="h-45 w-45 rounded-full bg-white object-cover transition duration-300 group-hover:scale-110 sm:h-35 sm:w-35"
            @click="openSelectAvatar"
        />
        <UiButton :name="t('common.confirm')" variant="toggleAvatar" @click="toggleAvatar" />
        <input
            type="file"
            @change="(e) => changeAvatar(e)"
            class="hidden"
            :ref="
              (el) => {
                fileInput = el as HTMLInputElement;
              }
            "
            accept="image/*"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { userAvatar, openSelectAvatar, toggleAvatar, fileInput } from "@/shared/lib";
import { useChangeAvatar } from "@/features/profile-change-avatar";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const { avatar } = userAvatar();
const { changeAvatar } = useChangeAvatar();
</script>
