<template>
  <main class="font-montserrat mt-45 pb-45 md:mt-65 lg:mt-95 xl:mt-25">
    <div class="flex flex-col">
      <div class="flex flex-col text-4xl font-extrabold sm:text-5xl">
        <span>{{ t("home.new") }}</span>
        <span>{{ t("home.thisWeek") }}</span>
      </div>
      <div class="mt-5 flex flex-col">
        <div class="mb-3 flex w-full border-b border-gray-300 pb-3">
          <router-link
            :to="{ name: 'shop/new-collections' }"
            class="ml-auto cursor-pointer text-[#722f37] transition duration-400 hover:scale-120 hover:text-[#5a252c]"
          >
            {{ t("home.seeAll") }}
          </router-link>
        </div>
        <WeekList :user="user" />
      </div>
    </div>
    <div class="mt-10 flex flex-col lg:mt-25">
      <div class="mb-8 flex flex-col text-4xl font-extrabold sm:text-5xl">
        <span>XIV</span>
        <span>{{ t("home.collections") }}</span>
        <span class="font-montserrat">25-26</span>
      </div>
      <FilterGender />
      <div class="flex flex-col gap-5">
        <YearList :user="user" />
        <Pagination :total-pages="totalYearPages" />
      </div>
    </div>
    <div class="mt-25 flex flex-col">
      <div class="flex justify-center">
        <div class="flex flex-col items-center">
          <h1 class="w-75 text-center text-5xl md:w-full">
            {{ t("home.approachTitle") }}
          </h1>
          <i class="mt-13 w-75 text-center font-extralight text-[#A3A3A3] md:w-135">
            {{ t("home.approachText") }}
          </i>
        </div>
      </div>
      <div class="mt-20 flex justify-center lg:mt-20 lg:flex">
        <ul class="no-scrollbar flex flex-col gap-10 overflow-x-auto whitespace-nowrap lg:flex lg:flex-row xl:gap-20">
          <li class="flex w-50 shrink-0 flex-col md:w-75 lg:w-75">
            <img :src="photo_1" alt="" loading="lazy" />
          </li>
          <li class="mt-0 flex w-50 shrink-0 flex-col md:w-75 lg:mt-20 lg:w-75">
            <img :src="photo_2" alt="" loading="lazy" />
          </li>
          <li class="flex w-50 shrink-0 flex-col md:w-75 lg:w-75">
            <img :src="photo_3" alt="" loading="lazy" />
          </li>
        </ul>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserData } from "@/shared/lib";
import { useYearProductData } from "@/widgets/home";
import { WeekList, YearList } from "@/widgets/home";
import { FilterGender } from "@/widgets/home";
import { Pagination } from "@/widgets/pagination";

import photo_1 from "@/assets/photos/8.webp";
import photo_2 from "@/assets/photos/9.webp";
import photo_3 from "@/assets/photos/pants.webp";

const { t } = useI18n();
const { user } = useUserData();
const { totalYearPages } = useYearProductData("ALL", "ALL");
</script>
