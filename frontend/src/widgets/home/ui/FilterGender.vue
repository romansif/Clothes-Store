<template>
  <div class="no-scrollbar flex gap-4 overflow-x-auto border-b border-gray-300 py-3 text-base whitespace-nowrap sm:gap-5 sm:text-lg">
    <button
      :class="[filterGenderClass, selectedGender === 'ALL' ? selectedFilterGenderClass : 'text-[#A3A3A3]']"
      @click="selectGender('ALL', 'ALL')"
    >
      {{ t("home.gender.all") }}
    </button>
    <button
      :class="[filterGenderClass, selectedGender === 'Man' ? selectedFilterGenderClass : 'text-[#A3A3A3]']"
      @click="selectGender('GENDER', 'Man')"
    >
      {{ t("home.gender.man") }}
    </button>
    <button
      :class="[filterGenderClass, selectedGender === 'Woman' ? selectedFilterGenderClass : 'text-[#A3A3A3]']"
      @click="selectGender('GENDER', 'Woman')"
    >
      {{ t("home.gender.woman") }}
    </button>
    <button
      :class="[filterGenderClass, selectedGender === 'Kids' ? selectedFilterGenderClass : 'text-[#A3A3A3]']"
      @click="selectGender('GENDER', 'Kids')"
    >
      {{ t("home.gender.kids") }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { filterProduct } from "@/shared/lib";
import { filterGenderClass, selectedFilterGenderClass } from "@/widgets/home";

const { t } = useI18n();
const { selectGender, selectedGender } = filterProduct();
</script>
