<template>
  <input
      type="file"
      class="hidden"
      @change="emit('change', $event)"
      :ref="
        (el) => {
          fileInput = el as HTMLInputElement;
        }
      "
      multiple
      accept="image/*"
  />
</template>

<script setup lang="ts">
import { ref } from "vue";
import {useProductStore} from "@/shared/model";

const emit = defineEmits<{
  change: [event: Event];
}>();

const store = useProductStore()

const fileInput = ref<HTMLInputElement | null>(null);
const open = (index?: number) => {
  store.currentIndex = index;
  fileInput.value?.click();
}

defineExpose({ open });
</script>
