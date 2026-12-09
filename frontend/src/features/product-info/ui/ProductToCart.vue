<template xmlns="http://www.w3.org/1999/html">
  <div class="mt-4 flex flex-col gap-6">
    <div class="flex flex-col gap-3">
      <button @click="toggleSizeGuide"
              class="w-43 cursor-pointer text-left text-[#A3A3A3]">
        {{ t("product.whatsMySize") }}
      </button>
      <button v-if="user.role !== 'Seller'"
              type="button"
              class="w-43 cursor-pointer text-left text-[#A3A3A3]"
              @click="startConversation(props.product.id)">
        {{ t("conversation.sendMessage") }}
      </button>
    </div>
    <router-link
      v-if="!props.user.id"
      :to="{ name: 'signIn' }"
      class="font-montserrat hidden w-full bg-black py-4 text-center text-sm font-semibold text-white lg:block"
    >
      {{ t("product.addToCart") }}
    </router-link>
    <UiButton
      v-if="props.user.role === 'Buyer' && isInStock(props.product) !== 0 && !isInCart(props.cart, props.product)"
      :name="t('product.addToCart')"
      variant="addToCart"
      @click="addToCart(props.product)"
    />
    <UiButton
      v-if="isInStock(props.product) === 0 && props.user.id"
      :name="t('product.outOfStock')"
      variant="outOfStack"
    />
    <div v-if="user.id && isInCart(props.cart, props.product)" class="flex h-fit items-center gap-18">
      <div
        class="flex items-center gap-6 rounded-full bg-zinc-900 px-4 py-3.5 text-lg transition duration-300 hover:scale-108"
      >
        <button
          class="rounded-full bg-zinc-600 px-2 py-1.5 text-white transition duration-300 hover:bg-zinc-700"
          @click="cartItem && updateCartItemQuantity({ type: 'add', cartItem })"
        >
          <img :src="plus" alt="" class="w-20" />
        </button>
        <span class="font-montserrat text-white">{{ cartItem?.quantity }}</span>
        <button
          class="rounded-full bg-zinc-600 px-2 py-1.5 text-white transition duration-300 hover:bg-zinc-700"
          @click="cartItem && updateCartItemQuantity({ type: 'remove', cartItem })"
        >
          <img :src="minus" alt="" class="w-20" />
        </button>
      </div>
      <router-link
        :to="{ name: 'cart' }"
        class="w-full transform cursor-pointer rounded-full bg-[#722f37] py-5 text-center font-[Montserrat] text-sm font-semibold text-white transition duration-400 hover:scale-108 hover:bg-[#5a252c] lg:block"
      >
        {{ t("product.goToCart") }}
      </router-link>
    </div>
  </div>
  <Transition name="modal">
    <SizeGuideModal v-if="sizeGuideModel" :product="props.product" />
  </Transition>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed } from "vue";
import {
  useAddToCart, isInStock, isInCart,
  toggleSizeGuide, sizeGuideModel
} from "@/features/product-info";
import { useStartConversation, useUpdateCartItem } from "@/shared/api";
import { SizeGuideModal } from "@/features/product-info";
import { UiButton } from "@/shared/ui/button";
import type { CartItem, Product, User } from "@/shared/model";

import plus from "@/assets/icons/cart/plus.svg";
import minus from "@/assets/icons/cart/minus.svg";

const props = defineProps<{
  user: User;
  product: Product;
  cart: CartItem[];
}>();

const cartItem = computed(() => isInCart(props.cart, props.product));

const { t } = useI18n();
const { addToCart } = useAddToCart();
const { startConversation } = useStartConversation()
const { updateCartItemQuantity } = useUpdateCartItem();
</script>
