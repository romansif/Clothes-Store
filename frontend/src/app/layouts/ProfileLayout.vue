<script setup lang="ts">
import { MainNavBar, SideBar, useSideBarStore } from "@/widgets/navigation";
import { Footer } from "@/widgets/footer";
import { NfcModal } from "@/shared/ui/nfc-modal";
import { useNfcModalStore } from "@/shared/ui/nfc-modal";

const store = useSideBarStore();
const modal = useNfcModalStore();
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#F0F0F0] font-montserrat">
    <MainNavBar />
    <div class="p-4 md:p-5 lg:p-6">
      <router-view />
    </div>
  </div>
  <Footer />
  <Transition name="sidebar">
    <SideBar v-if="store.sideBar" />
  </Transition>
  <Transition name="modal">
    <NfcModal v-if="modal.nfcModal" />
  </Transition>
</template>
