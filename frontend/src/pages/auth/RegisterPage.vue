<template>
  <Loading v-if="isPending" />
  <form action="" class="mt-5 sm:mt-10" @submit.prevent="register(currentRole)">
    <RegisterForm />
    <UiButton type="submit" variant="register" :name="t('auth.signUpBuyer')" />
  </form>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { signUp, currentRole } from "@/features/register-auth";
import { RegisterForm } from "@/features/register-auth";
import { UiButton } from "@/shared/ui/button";
import { Loading } from "@/shared/ui/state";

const { t } = useI18n();
const { register, isPending } = signUp();
</script>
