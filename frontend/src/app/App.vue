<script setup lang="ts">
import { useNotifyStore } from "@/shared/ui/notification";
import { Notification } from "@/shared/ui/notification";

const modal = useNotifyStore();
</script>

<template>
  <router-view />
  <Transition name="notify">
    <Notification v-if="modal.notify" />
  </Transition>
</template>

<style>
::selection {
  background-color: #3b3c36;
  color: #ffffff;
}
</style>
