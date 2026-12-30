<script setup lang="ts">
import { onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { infoRouteClass, infoSelectRouteClass, baseInfoRouteClass, useSideBarStore, useNavBar } from "@/widgets/navigation";
import { useUnreadCountCartStore } from "@/entities/cart-item";

import right_arrow from "@/assets/icons/arrows/arrow-right-white.svg";

const route = useRoute();

const { t } = useI18n();
const cart = useUnreadCountCartStore();
const store = useSideBarStore();
const { INFO_LINKS } = useNavBar(route);

watch(
  () => route.name,
  () => store.closeInfoSideBar(),
);

onMounted(cart.reset);
</script>

<template>
  <aside class="font-montserrat fixed inset-0 z-50">
    <div class="flex h-screen flex-col items-start overflow-y-auto bg-black px-4 py-6  sm:w-76.25 md:w-82.5">
      <div class="flex w-full flex-col gap-5">
        <div class="flex w-full items-start">
          <ul class="flex flex-col gap-10 font-light">
            <li v-for="item in INFO_LINKS" :key="item.link">
              <router-link
                :to="{ name: item.link }"
                :class="[baseInfoRouteClass, route.name === item.link ? infoSelectRouteClass : infoRouteClass]"
              >
                {{ t(item.name) }}
              </router-link>
            </li>
          </ul>
          <button type="button" :aria-label="t('aria.close')" class="ml-auto" @click="store.closeInfoSideBar()">
            <img :src="right_arrow" alt="" loading="lazy" class="arrow w-5" :class="{ rotated: store.infoSideBar }" />
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>
