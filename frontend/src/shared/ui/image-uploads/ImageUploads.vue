<template>
  <label for="">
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
  </label>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useProductStore } from "@/shared/model";

const emit = defineEmits<{
  change: [event: Event];
}>();

const store = useProductStore();

const fileInput = ref<HTMLInputElement | null>(null);

const open = (index?: number) => {
  if (!fileInput.value) return;
  store.currentIndex = index;
  fileInput.value.value = "";
  fileInput.value.click();
};

defineExpose({ open });
</script>
