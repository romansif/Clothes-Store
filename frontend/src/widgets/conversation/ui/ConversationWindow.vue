
<template>
  <div class="flex min-h-0 flex-col">
    <ConversationSearch />
    <ConversationList />
  </div>
</template>

<script setup lang="ts">
import { ConversationList, ConversationSearch } from "@/widgets/conversation";
</script>
