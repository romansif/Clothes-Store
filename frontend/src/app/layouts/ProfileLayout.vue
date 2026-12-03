<template>
  <div class="flex min-h-screen flex-col bg-[#F0F0F0]">
    <MainNavBar />
    <div class="p-4 md:p-5 lg:p-6">
      <router-view />
    </div>
  </div>
  <Footer />
  <Transition name="modal">
    <NfcModal v-if="nfcModal" />
  </Transition>
</template>

<script setup lang="ts">
import { MainNavBar } from "@/widgets/navigation";
import { Footer } from "@/widgets/footer";
import { NfcModal } from "@/shared/ui/nfc-modal";
import { nfcModal } from "@/shared/ui/nfc-modal/toggle-nfc";
</script>
