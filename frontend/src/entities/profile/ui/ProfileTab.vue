<script setup lang="ts">
import arrow_right from "@/assets/icons/arrows/arrow-right.svg";
import { ICONS, type TabIcon } from "@/entities/profile";

const props = defineProps<{
  name?: string;
  icon: TabIcon
}>();
</script>

<template>
  <div class="cursor-pointer" v-bind="$attrs">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="bg-[#F0F0F0] p-2 rounded-xl">
          <img :src="ICONS[props.icon]" alt="" class="w-7">
        </div>
        <span class="font-medium break-after-all">{{ props.name }}</span>
      </div>
      <img :src="arrow_right" alt="" loading="lazy" class="w-5" />
    </div>
  </div>
</template>
