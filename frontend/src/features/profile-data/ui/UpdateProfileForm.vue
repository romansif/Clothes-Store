<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import {
  useEditUserPassword,
  useChangePasswordStore,
  PROFILE_FORM_PHONE_INPUT_CLASS,
  PROFILE_FORM_SELECT_PHONE_CODE_CLASS,
  useEditUser,
} from "@/features/profile-data";
import { useUpdateUserFormStore } from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { UiInput } from "@/shared/ui/input";
import { UiPhoneInput } from "@/shared/ui/phone-input";

import opened from "@/assets/icons/password/opened.webp";
import closed from "@/assets/icons/password/closed.webp";

const { t } = useI18n();
const store = useUpdateUserFormStore();
const changePassword = useChangePasswordStore();
const { editUser, isPending: isUserPending } = useEditUser();
const { editUserPassword, isPending: isPasswordPending } = useEditUserPassword();

clearErrorsOnChange(store.form, store.errors);
</script>

<template>
  <form class="flex flex-col items-center gap-x-5 gap-y-5 sm:grid sm:grid-cols-2" @submit.prevent="editUser()">
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.name") }}</label>
      <UiInput
        v-model="store.form.name"
        :placeholder="t('profile.form.newNamePh')"
        variant="confidentialityData"
        :error-message="store.errors.name"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.surname") }}</label>
      <UiInput
        v-model="store.form.surName"
        :placeholder="t('profile.form.newSurnamePh')"
        variant="confidentialityData"
        :error-message="store.errors.surName"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.email") }}</label>
      <UiInput
        v-model="store.form.email"
        :placeholder="t('profile.form.newEmailPh')"
        variant="confidentialityData"
        :error-message="store.errors.email"
      />
    </div>
    <div class="flex w-full flex-col gap-3">
      <label>{{ t("profile.form.privatePhone") }}</label>
      <UiPhoneInput
        v-model="store.form.phone"
        :select-class="PROFILE_FORM_SELECT_PHONE_CODE_CLASS"
        :input-class="[PROFILE_FORM_PHONE_INPUT_CLASS.default, store.errors.phone ? PROFILE_FORM_PHONE_INPUT_CLASS.error : '']"
        :error-message="store.errors.phone"
      />
    </div>
    <UiButton
      type="submit"
      :name="t('profile.form.saveChanges')"
      tone="ink"
      :loading="isUserPending"
      class="w-fit px-6 py-3.5 text-start"
    />
  </form>
  <form @click.stop class="flex flex-col items-center gap-5 sm:items-start" @submit.prevent="editUserPassword()">
    <div class="flex w-full flex-col gap-10 sm:flex-row">
      <div class="flex w-full flex-col gap-3">
        <label>{{ t("profile.form.oldPassword") }}</label>
        <div class="relative">
          <div class="flex flex-col gap-3">
            <UiInput
              v-model="store.form.oldPassword"
              :type="changePassword.showOldPassword ? 'text' : 'password'"
              :placeholder="t('profile.form.oldPasswordPh')"
              variant="confidentialityData"
              :error-message="store.errors.oldPassword"
            />
          </div>
          <button
            type="button"
            :aria-label="t('aria.showPassword')"
            class="absolute top-4.5 right-3 w-7.5"
            @click.prevent="changePassword.toggleOldPassword"
          >
            <img :src="changePassword.showOldPassword ? opened : closed" alt="" loading="lazy" />
          </button>
        </div>
      </div>
      <div class="flex w-full flex-col gap-3">
        <label>{{ t("profile.form.newPassword") }}</label>
        <div class="relative">
          <div class="flex flex-col gap-3">
            <UiInput
              v-model="store.form.newPassword"
              :type="changePassword.showNewPassword ? 'text' : 'password'"
              :placeholder="t('profile.form.newPasswordPh')"
              variant="confidentialityData"
              :error-message="store.errors.newPassword"
            />
          </div>
          <button
            type="button"
            :aria-label="t('aria.showPassword')"
            class="absolute top-4.5 right-3 w-7.5"
            @click.prevent="changePassword.toggleNewPassword"
          >
            <img :src="changePassword.showNewPassword ? opened : closed" alt="" loading="lazy" />
          </button>
        </div>
      </div>
    </div>
    <UiButton
      type="submit"
      :name="t('profile.form.savePassword')"
      tone="ink"
      :loading="isPasswordPending"
      class="w-57.5 px-6 py-3.5 text-start"
    />
  </form>
</template>
