<script setup lang="ts">
import { checkoutClass } from "@/shared/model";
import { CheckoutHeader } from "@/widgets/checkout-header";
</script>

<template>
  <div class="min-h-screen bg-[#F0F0F0] font-montserrat">
    <div class="flex flex-col gap-4 p-4  md:gap-8 md:p-5 lg:p-6">
      <CheckoutHeader />
      <main :class="checkoutClass">
        <router-view />
      </main>
    </div>
  </div>
</template>
