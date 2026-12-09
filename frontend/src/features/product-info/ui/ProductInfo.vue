<template>
  <div v-if="props.user && props.product" class="flex items-center justify-between mt-12 w-full">
    <ProductPhotos :product="props.product" />
    <div class="flex w-125 flex-col px-4">
      <div class="flex flex-col gap-2">
        <div class="flex">
          <div class="mt-1 flex flex-col gap-1 font-medium">
            <h1>{{ props.product.title }}</h1>
            <h2>{{ props.product.collection?.name }} / {{ props.product.category }}</h2>
          </div>
          <div class="ml-auto flex flex-col gap-3 font-medium">
            <img
              v-if="props.user.role === 'Buyer'"
              :src="isFavorite(props.favorite, props.product, props.user.id) ? liked : like"
              alt=""
              class="w-8.75 cursor-pointer"
              @click="toggleFavorite({ favorite, product })"
            />
          </div>
        </div>
        <div class="font-montserrat mt-1 flex text-sm font-medium text-[#A3A3A3]">
          <span>{{ variantsInfo(addToCartForm, props.product) }}</span>
          <span class="font-montserrat ml-auto text-black"> $ {{ props.product.price }} </span>
        </div>
      </div>
      <p
        @click="toggleReadMore"
        :class="['mt-3 cursor-pointer break-after-all font-medium', fullDescription ? 'line-clamp-0' : 'line-clamp-2']"
      >
        {{ product.description }}
      </p>
      <ProductSpecific :user="props.user" :product="props.product" @add-color="addColor" @add-size="addSize" />
      <ProductToCart :user="props.user" :product="props.product" :cart="props.cart" />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  addColor, addSize,
  toggleReadMore, fullDescription
} from "@/features/product-info";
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
