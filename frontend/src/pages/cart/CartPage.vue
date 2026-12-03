<template>
  <main class="flex flex-col gap-8 px-0 sm:px-6 lg:px-12 xl:mt-20">
    <FavoriteCartHeader />
    <div class="flex flex-col items-center justify-between gap-10 xl:flex-row xl:items-start">
      <Transition name="view" mode="out-in">
        <CartList :user="user" />
      </Transition>
      <CartInfo v-if="cart.length" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCartData, useUserData } from "@/shared/lib";
import { useResetCartSelection } from "@/shared/api";
import { FavoriteCartHeader } from "@/widgets/favorite-cart-header";
import { CartList } from "@/widgets/cart-list";
import { CartInfo } from "@/features/cart-order-info";

const route = useRoute();
const router = useRouter();

const { user } = useUserData();
const { cart } = useCartData();
const { resetSelection } = useResetCartSelection();

onMounted(() => {
  if (route.query.reset) {
    resetSelection();
    router.replace({ query: {} });
  }
});
</script>
