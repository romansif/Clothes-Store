<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed } from "vue";
import { useRoute } from "vue-router";
import { AuthHeader } from "@/widgets/auth-header";
import { ROUTES } from "@/shared/routes";

const route = useRoute();

const { t } = useI18n();

const isLogin = computed(() => route.name === ROUTES.signIn);
</script>

<template>
  <div class="min-h-screen bg-white font-montserrat">
    <main class="fixed inset-0 flex items-center justify-center ">
      <div :class="['rounded-lg px-4 py-8', isLogin ? 'sm:w-100' : 'sm:w-140']">
        <div class="flex items-center justify-center">
          <div class="w-58.75 sm:w-68.75">
            <AuthHeader />
          </div>
        </div>
        <div class="mt-4 flex flex-col text-2xl font-bold transition duration-400 hover:scale-110 sm:mt-8 sm:text-3xl">
          <h1>{{ t("auth.welcomeTo") }}</h1>
          <h2 class="text-[#6B6B6B]">{{ t("brand.name") }}</h2>
        </div>
        <router-view />
      </div>
    </main>
  </div>
</template>
