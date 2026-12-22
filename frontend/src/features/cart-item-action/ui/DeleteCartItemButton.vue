<template>
  <button type="button" class="w-6 cursor-pointer md:w-7.5" @click="askDelete('DELETE_CART_ITEM', () => deleteCartItem(props.product.id))">
    <img :src="del" alt="" loading="lazy" />
  </button>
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
