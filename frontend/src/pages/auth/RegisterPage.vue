<template>
  <Loading v-if="isPending" />
  <form action="" class="mt-10" @submit.prevent="register(currentRole)">
    <RegisterForm />
    <div class="relative cursor-pointer duration-400 hover:scale-105">
      <UiButton type="submit" variant="register" :name="t('auth.signUpBuyer')" />
      <img :src="maki_arrow" alt="" class="absolute top-9.5 left-58 w-6.25 sm:left-118" />
    </div>
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { signUp, currentRole } from "@/features/register-auth";
import { RegisterForm } from "@/features/register-auth";
import { UiButton } from "@/shared/ui/button";
import { Loading } from "@/shared/ui/state";

import maki_arrow from "@/assets/icons/arrows/right-short-arrow.svg";

const { t } = useI18n();
const { register, isPending } = signUp();
</script>
