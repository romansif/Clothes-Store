<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserData } from "@/shared/lib";
import { useProductFormStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";

const { t } = useI18n();
const store = useProductFormStore();
const { user } = useUserData();
</script>

<template>
  <div class="fixed inset-0 font-montserrat">
    <div class="flex">
      <router-link
        @click="store.reset()"
        :to="{ name: ROUTES.sellerProducts, params: { id: user?.id } }"
        class="fixed top-2 right-2 h-fit w-fit transform cursor-pointer rounded-md bg-[#3B3C36] px-10 py-2 text-start text-xs font-medium text-white transition duration-300 hover:scale-108 hover:bg-[#1d1e1b] md:top-4 md:right-4"
      >
        {{ t("common.exit") }}
      </router-link>
    </div>
    <div class="no-scrollbar h-full overflow-hidden overflow-y-auto bg-white p-4 shadow-md md:bg-[#F0F0F0]">
      <div class="flex justify-center">
        <main class="flex flex-col gap-5">
          <router-view />
        </main>
      </div>
    </div>
  </div>
</template>
