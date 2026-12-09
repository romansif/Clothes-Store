<template>
  <TransitionGroup v-if="previews.length" name="list" tag="ul" class="flex items-center gap-5">
    <li v-for="(preview, index) in previews"
        :key="preview"
        class="relative h-18 w-18">
      <img :src="preview" alt=""
           class="h-full w-full rounded-xl object-cover" />
      <button
          type="button"
          class="absolute -top-1.5 -right-1.5 flex h-6 w-6 cursor-pointer items-center justify-center
          rounded-full border-2 border-white bg-black text-xs text-white"
          @click="emit('remove', index)"
      >
        ✕
      </button>
    </li>
  </TransitionGroup>
</template>

<script setup lang="ts">
defineProps<{
  previews: string[]
}>();

const emit = defineEmits<{
  remove: [index: number]
}>();
</script>