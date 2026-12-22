<template>
  <button
    type="button"
    class="w-7.5 cursor-pointer transition duration-400 hover:scale-120"
    @click="askDelete('DELETE_PRODUCT_ITEM', () => deleteProduct(props.product.id))"
  >
    <img :src="del" alt="" loading="lazy" />
  </button>
</template>

<script setup lang="ts">
import { useDeleteProduct } from "@/features/delete-seller-product";
import { useConfirmDelete } from "@/shared/ui/base-delete";
import type { Product } from "@/shared/model";

import del from "@/assets/icons/delete-close/delete.svg";

const props = defineProps<{
  product: Product;
}>();

const { deleteProduct } = useDeleteProduct();
const { askDelete } = useConfirmDelete();
</script>
