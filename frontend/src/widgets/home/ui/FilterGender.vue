<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { filterProduct } from "@/shared/lib";
import { filterGenderClass, selectedFilterGenderClass } from "@/widgets/home";

const { t } = useI18n();
const { selectGender, selectedGender } = filterProduct();
</script>

<template>
  <div class="flex gap-5 border-b border-gray-300 py-3 text-sm sm:text-lg">
    <button
      type="button"
      :class="[filterGenderClass, selectedGender === 'ALL' ? selectedFilterGenderClass : 'text-[#6B6B6B]']"
      @click="selectGender('ALL', 'ALL')"
    >
      {{ t("home.gender.all") }}
    </button>
    <button
      type="button"
      :class="[filterGenderClass, selectedGender === 'Man' ? selectedFilterGenderClass : 'text-[#6B6B6B]']"
      @click="selectGender('GENDER', 'Man')"
    >
      {{ t("home.gender.man") }}
    </button>
    <button
      type="button"
      :class="[filterGenderClass, selectedGender === 'Woman' ? selectedFilterGenderClass : 'text-[#6B6B6B]']"
      @click="selectGender('GENDER', 'Woman')"
    >
      {{ t("home.gender.woman") }}
    </button>
    <button
      type="button"
      :class="[filterGenderClass, selectedGender === 'Kids' ? selectedFilterGenderClass : 'text-[#6B6B6B]']"
      @click="selectGender('GENDER', 'Kids')"
    >
      {{ t("home.gender.kids") }}
    </button>
  </div>
</template>
