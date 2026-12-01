<template>
  <main class="flex flex-col">
    <MyProductList :user="user" />
  </main>
  <Transition name="modal">
    <DeleteModal v-if="state.open" />
  </Transition>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { MyProductList } from "@/widgets/my-product-list";
import { DeleteModal } from "@/shared/ui/base-delete";

const { user } = useUserData();
const { state } = useConfirmDelete();
</script>
