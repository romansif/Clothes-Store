<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useAuthHeader } from "@/widgets/auth-header";
import { useLoginFormStore } from "@/entities/auth-form";
import { useRegisterFormStore } from "@/features/register-auth";
import { ROUTES } from "@/shared/routes";

const route = useRoute();

const { t } = useI18n();
const login = useLoginFormStore();
const register = useRegisterFormStore();
const { isLogin, isRegister } = useAuthHeader(route);
</script>

<template>
  <div class="flex items-center justify-between font-medium">
    <router-link :to="{ name: ROUTES.signIn }" class="transition duration-400 hover:scale-120" @click="register.reset()">
      <span :class="[isLogin ? 'text-black' : 'text-[#6B6B6B]']">{{ t("auth.signIn") }}</span>
    </router-link>
    <router-link :to="{ name: ROUTES.signUp }" class="transition duration-400 hover:scale-110" @click="login.reset()">
      <span :class="[isRegister ? 'text-black' : 'text-[#6B6B6B]']">{{ t("auth.signUp") }}</span>
    </router-link>
  </div>
</template>
