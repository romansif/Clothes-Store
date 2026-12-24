<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { filterProduct } from "@/shared/lib";
import { filterGenderClass, selectedFilterGenderClass } from "@/widgets/home";

const { t } = useI18n();
const { isActive, toggleFilter } = filterProduct();
</script>

<template>
  <div class="flex gap-5 border-b border-gray-300 py-3 text-sm sm:text-lg">
    <button
      type="button"
      :class="[isActive('ALL', 'ALL')  ? selectedFilterGenderClass : filterGenderClass]"
      @click="toggleFilter('ALL', 'ALL')"
    >
      {{ t("home.gender.all") }}
    </button>
    <button
      type="button"
      :class="[isActive('GENDER', 'Man') ? selectedFilterGenderClass : filterGenderClass]"
      @click="toggleFilter('GENDER', 'Man')"
    >
      {{ t("home.gender.man") }}
    </button>
    <button
      type="button"
      :class="[isActive('GENDER', 'Woman') ? selectedFilterGenderClass : filterGenderClass]"
      @click="toggleFilter('GENDER', 'Woman')"
    >
      {{ t("home.gender.woman") }}
    </button>
    <button
      type="button"
      :class="[isActive('GENDER', 'Kids') ? selectedFilterGenderClass : filterGenderClass]"
      @click="toggleFilter('GENDER', 'Kids')"
    >
      {{ t("home.gender.kids") }}
    </button>
  </div>
</template>
