<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed } from "vue";
import { useAddToCart, isInStock, isInCart, useSizeGuideStore } from "@/features/product-info";
import { useStartConversation, useUpdateCartItem } from "@/shared/api";
import { SizeGuideModal } from "@/features/product-info";
import { UiButton } from "@/shared/ui/button";
import { ROUTES } from "@/shared/routes";
import type { Product, User } from "@/shared/model";
import type { CartItem } from "@/entities/cart-item";

import plus from "@/assets/icons/cart/plus.svg";
import minus from "@/assets/icons/cart/minus.svg";

const props = defineProps<{
  user: User;
  product: Product;
  cart: CartItem[];
}>();

const cartItem = computed(() => isInCart(props.cart, props.product));

const { t } = useI18n();
const store = useSizeGuideStore();
const { addToCart, isPending } = useAddToCart();
const { startConversation } = useStartConversation();
const { updateCartItemQuantity } = useUpdateCartItem();
</script>

<template>
  <div class="mt-4 flex flex-col gap-6">
    <div class="flex flex-col gap-3">
      <button type="button" class="w-fit cursor-pointer text-left text-[#6B6B6B] hover:text-black" @click="store.toggleSizeGuide()">
        {{ t("product.whatsMySize") }}
      </button>
      <button
        v-if="user.role !== 'Seller'"
        type="button"
        class="w-fit cursor-pointer text-left text-[#6B6B6B] hover:text-black"
        @click="startConversation(props.product.id)"
      >
        {{ t("conversation.sendMessage") }}
      </button>
    </div>
    <router-link
      v-if="!props.user.id"
      :to="{ name: ROUTES.signIn }"
      class="block w-full bg-black py-4 text-center font-montserrat text-sm font-semibold text-white"
    >
      {{ t("product.addToCart") }}
    </router-link>
    <UiButton
      v-if="props.user.role === 'Buyer' && isInStock(props.product) !== 0 && !isInCart(props.cart, props.product)"
      :name="t('product.addToCart')"
      variant="addToCart"
      @click="addToCart(props.product)"
      tone="wine"
      class="py-5 text-sm lg:block"
      :loading="isPending"
    />
    <UiButton v-if="isInStock(props.product) === 0 && props.user.id" :name="t('product.outOfStock')" tone="inkDisabled" class="py-4" />
    <div v-if="user.id && isInCart(props.cart, props.product)" class="flex items-center gap-3 sm:gap-6">
      <div
        class="flex shrink-0 items-center gap-4 rounded-full bg-zinc-900 px-3 py-3 text-lg transition duration-300 hover:scale-105 sm:gap-6 sm:px-4 sm:py-3.5"
      >
        <button
          type="button"
          :aria-label="t('aria.editItem')"
          class="rounded-full bg-zinc-600 p-2 transition duration-300 hover:bg-zinc-700"
          @click="cartItem && updateCartItemQuantity({ type: 'add', cartItem })"
        >
          <img :src="plus" alt="" loading="lazy" class="w-4" />
        </button>
        <span class="min-w-5 text-center font-montserrat text-white">{{ cartItem?.quantity }}</span>
        <button
          type="button"
          :aria-label="t('aria.editItem')"
          class="rounded-full bg-zinc-600 p-2 transition duration-300 hover:bg-zinc-700"
          @click="cartItem && updateCartItemQuantity({ type: 'remove', cartItem })"
        >
          <img :src="minus" alt="" loading="lazy" class="w-4" />
        </button>
      </div>
      <router-link
        :to="{ name: 'cart' }"
        class="block min-w-0 flex-1 rounded-full bg-[#722f37] py-4 text-center font-montserrat text-sm font-semibold text-white transition duration-400 hover:scale-105 hover:bg-[#5a252c] sm:py-5"
      >
        {{ t("product.goToCart") }}
      </router-link>
    </div>
  </div>
  <Transition name="modal">
    <SizeGuideModal v-if="store.sizeGuideModel" :product="props.product" />
  </Transition>
</template>
