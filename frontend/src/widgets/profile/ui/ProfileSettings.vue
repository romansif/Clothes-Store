<template>
  <div
    v-if="props.user"
    class="flex w-full max-w-87.5 flex-col rounded-xl bg-white shadow-2xl sm:max-w-150 md:max-w-175 lg:max-w-237.5 xl:max-w-175"
  >
    <div class="flex flex-wrap gap-3 p-4 sm:p-5">
      <div class="flex items-center gap-4 sm:gap-10">
        <img
          :src="props.user ? avatar() : profile"
          alt=""
          class="h-16 w-16 rounded-full sm:h-25 sm:w-25 bg-white object-cover transition duration-300 group-hover:scale-110"
        />
        <div class="flex min-w-0 flex-col gap-4 text-base font-semibold sm:text-xl">
          <div class="font-dm-sans flex gap-2">
            <span>{{ t("profile.name") }}</span>
            <span>
              {{ props.user.name }}
            </span>
          </div>
          <div v-if="!props.user.surName" class="flex gap-2">
            <span class="text-sm font-medium opacity-50">{{ t("profile.surnameNotProvided") }}</span>
          </div>
          <div v-else class="font-dm-sans flex gap-2">
            <span>{{ t("profile.surname") }}</span>
            <span>
              {{ props.user.surName }}
            </span>
          </div>
        </div>
      </div>
      <div class="ml-auto flex gap-2">
        <ProfileMenu :user="props.user" />
      </div>
    </div>
    <div class="flex flex-col border-t border-gray-300 font-medium">
      <OpenProfileModals :user="props.user" />
    </div>
  </div>
  <ProfileModals />
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { userAvatar } from "@/shared/lib";
import { OpenProfileModals } from "@/widgets/profile";
import { ProfileModals } from "@/widgets/profile";
import { ProfileMenu } from "@/features/profile-menu";
import type { User } from "@/shared/model";

import profile from "@/assets/icons/nav/default-avatar.webp";

const props = defineProps<{
  user: User;
}>();

const { t } = useI18n();
const { avatar } = userAvatar();
</script>
