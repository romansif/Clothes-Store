<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useSideBarStore, baseInfoRouteClass, useNavBar } from "@/widgets/navigation";
import { infoRouteClass, infoSelectRouteClass } from "@/widgets/navigation/model/route.variants";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

import catalog from "@/assets/icons/nav/info-catalog.svg";

const route = useRoute();

const { t } = useI18n();
const store = useSideBarStore();
const { INFO_LINKS } = useNavBar(route);
</script>

<template>
  <nav class="font-montserrat flex items-center justify-between gap-4 p-4 font-[Montserrat] md:p-5 lg:p-6">
    <span class="hidden text-4xl font-bold whitespace-nowrap lg:flex">{{ t("brand.name") }}</span>
    <button type="button" :aria-label="t('aria.openMenu')" class="flex shrink-0 sm:hidden" @click="store.openInfoSideBar()">
      <img :src="catalog" alt="" loading="eager" class="w-12" />
    </button>
    <div class="flex items-center justify-between gap-20 sm:flex-1 lg:flex-none">
      <ul class="hidden items-center gap-5 sm:flex md:gap-10">
        <li v-for="item in INFO_LINKS" :key="item.link">
          <router-link
            :to="{ name: item.link }"
            :class="[baseInfoRouteClass, route.name === item.link ? infoSelectRouteClass : infoRouteClass]"
          >
            {{ t(item.name) }}
          </router-link>
        </li>
      </ul>
      <LanguageSwitcher class="w-32 shrink-0 md:w-40" />
    </div>
  </nav>
</template>
