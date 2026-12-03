<template>
  <div class="min-h-screen bg-white">
    <div class="fixed top-0 right-0 z-10 p-3">
      <LanguageSwitcher />
    </div>
    <main class="font-raleway fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
      <div :class="['rounded-lg px-4 py-8', isLogin ? 'w-full max-w-105' : 'w-full max-w-87.5 sm:max-w-140']">
        <div class="flex items-center justify-center">
          <div class="w-58.75 sm:w-68.75">
            <AuthHeader />
          </div>
        </div>
        <div class="mt-10 flex w-62 flex-col text-3xl font-bold transition duration-400 hover:scale-110">
          <h1>{{ t("auth.welcomeTo") }}</h1>
          <h2 class="text-[#A3A3A3]">{{ t("brand.name") }}</h2>
        </div>
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed } from "vue";
import { useRoute } from "vue-router";
import { AuthHeader } from "@/widgets/auth-header";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

const route = useRoute();

const { t } = useI18n();

const isLogin = computed(() => route.name === "signIn");
</script>
