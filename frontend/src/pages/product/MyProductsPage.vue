<template>
  <main class="flex flex-col">
    <MyProductList :user="user" />
  </main>
  <Transition name="modal">
    <DeleteModal v-if="baseDelete.state.open" />
  </Transition>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { useBaseDeleteStore } from "@/shared/ui/base-delete";
import { MyProductList } from "@/widgets/my-product-list";
import { DeleteModal } from "@/shared/ui/base-delete";

const { user } = useUserData();
const baseDelete = useBaseDeleteStore();
</script>
