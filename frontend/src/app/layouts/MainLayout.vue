<template>
  <div class="min-h-screen bg-[#F0F0F0]">
    <MainNavBar />
    <div class="font-montserrat p-4 md:p-5 lg:p-6">
      <router-view />
    </div>
  </div>
  <Footer />
  <Transition name="sidebar">
    <SideBar v-if="sideBar" />
  </Transition>
  <Transition name="modal">
    <NfcModal v-if="nfcModal" />
  </Transition>
</template>

<script setup lang="ts">
import { sideBar } from "@/widgets/navigation";
import { MainNavBar, SideBar } from "@/widgets/navigation";
import { Footer } from "@/widgets/footer";
import { NfcModal } from "@/shared/ui/nfc-modal";
import { nfcModal } from "@/shared/ui/nfc-modal";
</script>
