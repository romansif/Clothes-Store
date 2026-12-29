<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { previewHelper } from "@/entities/product-card";
import { productPreviewClass } from "@/shared/model";
import { PRODUCT_CARD_VARIANTS } from "../model/product-card.variants";
import type { Product } from "@/shared/model";
import type { User } from "@/shared/model";
import type { ProductCardVariant } from "@/entities/product-card";
import type { FavoriteItem } from "@/entities/favorite-item";

import liked from "@/assets/icons/nav/liked.webp";
import like from "@/assets/icons/nav/like.webp";
import { productHelper } from "@/shared/lib";
import { ROUTES } from "@/shared/routes";

const props = defineProps<{
  user: User | undefined;
  product: Product;
  favorite: FavoriteItem[];
  variant: ProductCardVariant;
  priority?: boolean;
}>();

const emit = defineEmits<{
  toggleToFavorite: [favorite: FavoriteItem[], product: Product];
}>();

const { t } = useI18n();
const { getProductId, isFavorite } = productHelper();
const { isOutOfStack, productPreview, hoverSrc } = previewHelper();
</script>

<template>
  <template v-if="product">
    <div class="relative">
      <router-link :to="{ name: ROUTES.productDetails, params: { id: getProductId(props.product) } }" class="group grid overflow-hidden">
        <img
          :src="productPreview(product)"
          alt=""
          :loading="priority ? 'eager' : 'lazy'"
          :fetchpriority="priority ? 'high' : 'auto'"
          :class="[
            productPreviewClass(PRODUCT_CARD_VARIANTS[props.variant].size, props.product),
            'col-start-1 row-start-1 object-cover transition-opacity duration-400',
            hoverSrc(product) ? 'group-hover:opacity-0' : '',
          ]"
        />
        <img
          v-if="hoverSrc(product)"
          :src="hoverSrc(product)"
          alt=""
          loading="lazy"
          :class="[
            PRODUCT_CARD_VARIANTS[props.variant].size,
            'col-start-1 row-start-1 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100',
          ]"
        />
        <span v-if="isOutOfStack(props.product)" :class="[PRODUCT_CARD_VARIANTS[props.variant].stack, 'z-10']">
          {{ t("product.outOfStock") }}
        </span>
      </router-link>
      <button
        type="button"
        :aria-label="t('aria.addToFavorite')"
        :class="[PRODUCT_CARD_VARIANTS[props.variant].button, 'z-10']"
        @click="emit('toggleToFavorite', props.favorite, props.product)"
      >
        <img
          v-if="user?.role === 'Buyer'"
          :src="isFavorite(props.favorite, props.product, props.user?.id) ? liked : like"
          alt=""
          loading="lazy"
          size="8"
        />
      </button>
    </div>
  </template>
</template>
