<template>
  <div
      v-if="props.user && props.product"
      class="mx-auto mt-6 flex w-full max-w-7xl flex-col items-center gap-8 px-4 md:mt-12 md:px-6
         lg:flex-row lg:justify-between"
  >
    <ProductPhotos :product="props.product" class="w-full lg:flex-1" />
    <div class="flex w-full flex-col md:w-125 lg:shrink-0">
      <div class="flex flex-col gap-2">
        <div class="flex items-start gap-4">
          <div class="mt-1 flex min-w-0 flex-col gap-1 font-medium">
            <h1 class="text-xl md:text-2xl">{{ props.product.title }}</h1>
            <h2 class="text-sm text-[#A3A3A3] md:text-base">
              {{ props.product.collection?.name }} / {{ props.product.category }}
            </h2>
          </div>
          <img
              v-if="props.user.role === 'Buyer'"
              :src="isFavorite(props.favorite, props.product, props.user.id) ? liked : like"
              alt=""
              class="ml-auto w-8 shrink-0 cursor-pointer md:w-8.75"
              @click="toggleFavorite({ favorite, product })"
          />
        </div>
        <div class="font-montserrat mt-1 flex items-start gap-4 text-sm font-medium text-[#A3A3A3]">
          <span class="min-w-0">{{ variantsInfo(addToCartForm, props.product) }}</span>
          <span class="ml-auto shrink-0 text-lg whitespace-nowrap text-black md:text-base">
          $ {{ props.product.price }}
        </span>
        </div>
      </div>
      <p
          @click="toggleReadMore"
          :class="['mt-3 w-full cursor-pointer font-medium', fullDescription ? 'line-clamp-none' : 'line-clamp-2']"
      >
        {{ product.description }}
      </p>
      <ProductSpecific :user="props.user" :product="props.product" @add-color="addColor" @add-size="addSize" />
      <ProductToCart :user="props.user" :product="props.product" :cart="props.cart" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { addColor, addSize, toggleReadMore, fullDescription } from "@/features/product-info";
import { previewHelper } from "@/shared/ui/product-card";
import { useToggleFavorite } from "@/shared/api";
import { refClearErrorsOnChange, productHelper } from "@/shared/lib";
import { ProductPhotos, ProductSpecific, addToCartForm, addToCartFormErrorMessages } from "@/entities/product-info";
import { ProductToCart } from "@/features/product-info";
import type { CartItem, FavoriteItem, Product, User } from "@/shared/model";

import like from "@/assets/icons/nav/like.webp";
import liked from "@/assets/icons/nav/liked.webp";

const props = defineProps<{
  user: User | undefined;
  product: Product;
  cart: CartItem[];
  favorite: FavoriteItem[];
}>();

const { isFavorite } = previewHelper();
const { variantsInfo } = productHelper();
const { toggleFavorite } = useToggleFavorite();

refClearErrorsOnChange(addToCartForm, addToCartFormErrorMessages);
</script>
