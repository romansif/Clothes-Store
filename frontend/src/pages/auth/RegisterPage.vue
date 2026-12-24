<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { signUp, useRegisterFormStore } from "@/features/register-auth";
import { RegisterForm } from "@/features/register-auth";
import { UiButton } from "@/shared/ui/button";
import { Loading } from "@/shared/ui/state";

const { t } = useI18n();
const store = useRegisterFormStore();
const { register, isPending } = signUp();
</script>

<template>
  <Loading v-if="isPending" />
  <form action="" class="mt-5 sm:mt-10" @submit.prevent="register(store.currentRole)">
    <RegisterForm />
    <UiButton type="submit" :name="t('auth.signUpBuyer')" tone="ink" class="mt-6 px-6 py-3.5 text-start font-semibold" />
  </form>
</template>
