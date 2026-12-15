<template>
  <nav class="flex items-center justify-between gap-4 p-4 font-[Montserrat] md:p-5 lg:p-6">
    <span class="hidden text-4xl font-bold whitespace-nowrap lg:flex">{{ t("brand.name") }}</span>
    <button class="flex shrink-0 sm:hidden">
      <img :src="catalog" alt="" class="w-12" />
    </button>
    <div class="flex items-center justify-between gap-20 sm:flex-1 lg:flex-none">
      <ul class="hidden items-center gap-5 sm:flex md:gap-10">
        <li v-for="item in LINKS" :key="item.link">
          <router-link
            :to="{ name: item.link }"
            :class="
              route.name === item.link
                ? 'scale-110 border-b-3 border-white text-white'
                : 'text-white/80 hover:scale-110 hover:text-white'
            "
            class="group inline-flex cursor-pointer items-center gap-3 text-lg font-semibold whitespace-nowrap uppercase transition-all duration-500"
          >
            {{ t(item.name) }}
          </router-link>
        </li>
      </ul>
      <LanguageSwitcher class="w-32 shrink-0 md:w-40" />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

import catalog from "@/assets/icons/nav/info-catalog.svg";

const route = useRoute();

const { t } = useI18n();

const LINKS = [
  { link: "about", name: "footer.about" },
  { link: "prices", name: "footer.pricing" },
  { link: "contacts", name: "footer.contacts" },
  { link: "home", name: "nav.home" },
];
</script>
