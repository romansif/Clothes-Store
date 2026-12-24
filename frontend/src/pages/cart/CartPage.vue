<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { useCartData } from "@/entities/cart-item";
import { FavoriteCartHeader } from "@/widgets/favorite-cart-header";
import { CartList } from "@/widgets/cart-list";
import { CartInfo } from "@/features/cart-item-action";

const { user } = useUserData();
const { cart } = useCartData();
</script>

<template>
  <main class="flex flex-col gap-8 sm:px-12 xl:mt-20">
    <FavoriteCartHeader />
    <div class="flex flex-col gap-15 xl:flex-row xl:justify-between">
      <Transition name="view" mode="out-in">
        <CartList :user="user" />
      </Transition>
      <CartInfo v-if="cart.length" />
    </div>
  </main>
</template>
