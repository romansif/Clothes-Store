<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { useDeleteCartItem } from "@/shared/api";
import type { Product } from "@/shared/model";

import del from "@/assets/icons/delete-close/delete.svg";

const props = defineProps<{
  product: Product;
}>();

const { t } = useI18n();
const { askDelete } = useConfirmDelete();
const { deleteCartItem } = useDeleteCartItem();
</script>

<template>
  <button
    type="button"
    :aria-label="t('aria.deleteItem')"
    class="w-6 cursor-pointer md:w-7.5"
    @click="askDelete('DELETE_CART_ITEM', () => deleteCartItem(props.product.id))"
  >
    <img :src="del" alt="" loading="lazy" />
  </button>
</template>
