<template>
  <div class="flex items-center justify-between font-medium">
    <router-link
      :to="{ name: 'auth.sign-in' }"
      class="transition duration-400 hover:scale-120"
      @click="register.reset()"
    >
      <span :class="[isLogin ? 'text-black' : 'text-[#A3A3A3]']">{{ t("auth.signIn") }}</span>
    </router-link>
    <router-link :to="{ name: 'auth.sign-up' }" class="transition duration-400 hover:scale-110" @click="login.reset()">
      <span :class="[isRegister ? 'text-black' : 'text-[#A3A3A3]']">{{ t("auth.signUp") }}</span>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useAuthHeader } from "@/widgets/auth-header";
import { useLoginFormStore } from "@/entities/login";
import { useRegisterFormStore } from "@/features/register-auth";

const route = useRoute();

const { t } = useI18n();
const login = useLoginFormStore();
const register = useRegisterFormStore();
const { isLogin, isRegister } = useAuthHeader(route);
</script>
