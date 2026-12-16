<template>
  <aside class="fixed inset-0 z-50">
    <div class="font-montserrat flex h-screen flex-col gap-5 items-start overflow-y-auto bg-black px-4 py-6 sm:w-76.25 md:w-82.5">
      <div class="w-full flex flex-col gap-5">
        <div class="w-full flex items-start md:hidden">
          <ul class="flex flex-col gap-5 font-light">
            <li v-for="item in INFO_LINKS" :key="item.link">
              <router-link :to="{ name: item.link }"
                           :class="[baseInfoRouteClass, route.name === item.link ? infoSelectRouteClass : infoRouteClass]">
                {{ t(item.name) }}
              </router-link>
            </li>
          </ul>
          <button type="button" @click="closeSideBar()" class="ml-auto">
            <img :src="right_arrow" alt="" class="arrow w-5" :class="{ rotated: infoSideBar }" />
          </button>
        </div>
      </div>
      <div class="fixed bottom-4 left-2">
        <LanguageSwitcher class="w-40" />
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import {
  closeSideBar,
  infoRouteClass,
  infoSelectRouteClass,
  infoSideBar,
  INFO_LINKS, baseInfoRouteClass
} from "@/widgets/navigation";
import { cartStore } from "@/shared/model";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

import right_arrow from "@/assets/icons/arrows/arrow-right-white.svg";

const route = useRoute();

const { t } = useI18n();
const { reset } = cartStore();

onMounted(reset);
</script>
