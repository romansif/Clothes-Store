<template>
  <nav class="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 p-4 font-[Montserrat] md:p-5 lg:p-6">
    <span class="text-2xl font-bold sm:text-4xl">{{ t("brand.name") }}</span>
    <div class="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:gap-20">
      <ul class="flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-6 lg:gap-10">
        <li v-for="item in LINKS" :key="item.link">
          <router-link
            :to="{ name: item.link }"
            :class="
              route.name === item.link
                ? 'scale-110 border-b-3 border-white text-white'
                : 'text-white/80 hover:scale-110 hover:text-white'
            "
            class="group inline-flex cursor-pointer items-center gap-3 text-sm font-semibold uppercase sm:text-base lg:text-lg transition-all duration-500"
          >
            {{ t(item.name) }}
          </router-link>
        </li>
      </ul>
      <LanguageSwitcher class="w-40 self-start" />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

const route = useRoute();

const { t } = useI18n();

const LINKS = [
  { link: "about", name: "footer.about" },
  { link: "prices", name: "footer.pricing" },
  { link: "contacts", name: "footer.contacts" },
  { link: "home", name: "nav.home" },
];
</script>
