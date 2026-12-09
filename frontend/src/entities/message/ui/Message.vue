<template>
  <li class="flex flex-col gap-1.5 ml-auto">
    <div class="flex flex-col gap-1.5">
      <ul v-if="props.message.images.length" class="flex flex-wrap gap-5">
        <li v-for="image in props.message.images">
          <img :src="messageImages(image)" alt="" class="w-30 h-35 rounded-xl">
        </li>
      </ul>
      <span v-if="props.message.body.length" class="text-white w-fit px-5 py-2.5 ml-auto bg-black rounded-xl">
        {{ props.message.body }}
      </span>
    </div>
    <span class="ml-auto text-sm text-[#A3A3A3]">
      {{ props.message.time_created_at }}
    </span>
  </li>
</template>

<script setup lang="ts">
import type { MessageProps } from "@/entities/message";

const props = defineProps<{
  message: MessageProps
}>()

const messageImages = (image: string) => `${import.meta.env.VITE_SERVER_URL}/${image}`;
</script>

