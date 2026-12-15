<template>
  <form class="flex flex-col items-center gap-x-5 gap-y-5 sm:grid sm:grid-cols-2" @submit.prevent="editUser()">
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.name") }}</label>
      <UiInput
          v-model="updateUserForm.name"
          :placeholder="t('profile.form.newNamePh')"
          variant="confidentialityData"
          :error-message="updateUserFormErrorMessages.name"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.surname") }}</label>
      <UiInput
          v-model="updateUserForm.surName"
          :placeholder="t('profile.form.newSurnamePh')"
          variant="confidentialityData"
          :error-message="updateUserFormErrorMessages.surName"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.email") }}</label>
      <UiInput
          v-model="updateUserForm.email"
          :placeholder="t('profile.form.newEmailPh')"
          variant="confidentialityData"
          :error-message="updateUserFormErrorMessages.email"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.privatePhone") }}</label>
      <UiPhoneInput
          v-model="updateUserForm.phone"
          :select-class="PROFILE_FORM_SELECT_PHONE_CODE_CLASS"
          :input-class="[
            PROFILE_FORM_PHONE_INPUT_CLASS.default,
            updateUserFormErrorMessages.phone ? PROFILE_FORM_PHONE_INPUT_CLASS.error : '',
          ]"
          :error-message="updateUserFormErrorMessages.phone"
      />
    </div>
    <UiButton type="submit" :name="t('profile.form.saveChanges')" variant="profileForm" />
  </form>
  <form @click.stop class="flex flex-col items-center gap-5 sm:items-start" @submit.prevent="editUserPassword()">
    <div class="flex flex-col gap-10 w-full sm:flex-row">
      <div class="flex w-full flex-col gap-3">
        <label>{{ t("profile.form.oldPassword") }}</label>
        <div class="relative">
          <div class="flex flex-col gap-3">
            <UiInput
                v-model="updateUserForm.oldPassword"
                :type="showOldPassword ? 'text' : 'password'"
                :placeholder="t('profile.form.oldPasswordPh')"
                variant="confidentialityData"
                :error-message="updateUserFormErrorMessages.oldPassword"
            />
          </div>
          <img @click.prevent="toggleOldPassword"
               :src="showOldPassword ? opened : closed" alt=""
               class="absolute top-4.5 right-3 w-7.5"
          />
        </div>
      </div>
      <div class="flex w-full flex-col gap-3">
        <label>{{ t("profile.form.newPassword") }}</label>
        <div class="relative">
          <div class="flex flex-col gap-3">
            <UiInput
                v-model="updateUserForm.newPassword"
                :type="showNewPassword ? 'text' : 'password'"
                :placeholder="t('profile.form.newPasswordPh')"
                variant="confidentialityData"
                :error-message="updateUserFormErrorMessages.newPassword"
            />
          </div>
          <img
              @click.prevent="toggleNewPassword"
              :src="showNewPassword ? opened : closed"
              alt=""
              class="absolute top-4.5 right-3 w-7.5"
          />
        </div>
      </div>
    </div>
    <UiButton type="submit" :name="t('profile.form.savePassword')" variant="profileForm" />
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { refClearErrorsOnChange } from "@/shared/lib";
import {
  useEditUserPassword,
  useTogglePassword,
  PROFILE_FORM_PHONE_INPUT_CLASS,
  PROFILE_FORM_SELECT_PHONE_CODE_CLASS, useEditUser,
} from "@/features/profile-data";
import { updateUserForm, updateUserFormErrorMessages } from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { UiInput } from "@/shared/ui/input";
import { UiPhoneInput } from "@/shared/ui/phone-input";

import opened from "@/assets/icons/password/opened.webp";
import closed from "@/assets/icons/password/closed.webp";

const { t } = useI18n();
const { editUser } = useEditUser()
const { editUserPassword } = useEditUserPassword();
const { toggleOldPassword, toggleNewPassword, showOldPassword, showNewPassword } = useTogglePassword();

refClearErrorsOnChange(updateUserForm, updateUserFormErrorMessages);
</script>
