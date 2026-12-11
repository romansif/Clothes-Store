<template>
  <img
    @click="askDelete('DELETE_CART_ITEM', () => deleteCartItem(props.product.id))"
    :src="del"
    alt=""
    class="w-6 cursor-pointer transition duration-400 hover:scale-120 sm:w-7.5"
  />
</template>

<script setup lang="ts">
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { useDeleteCartItem } from "@/shared/api";
import type { Product } from "@/shared/model";

import del from "@/assets/icons/delete-close/delete.svg";

const props = defineProps<{
  product: Product;
}>();

const { deleteCartItem } = useDeleteCartItem();
const { askDelete } = useConfirmDelete();
</script>
