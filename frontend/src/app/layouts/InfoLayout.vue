<script setup lang="ts">
import { useSideBarStore } from "@/widgets/navigation";
import { InfoNavBar, InfoSideBar } from "@/widgets/navigation";
import { InfoFooter } from "@/widgets/footer";
import { NfcModal } from "@/shared/ui/nfc-modal";
import { useNfcModalStore } from "@/shared/ui/nfc-modal";

const store = useSideBarStore();
const modal = useNfcModalStore();
</script>

<template>
  <div class="flex min-h-screen flex-col bg-black  text-white font-montserrat">
    <InfoNavBar />
    <main class="flex-1">
      <router-view />
    </main>
    <InfoFooter />
  </div>
  <Transition name="sidebar">
    <InfoSideBar v-if="store.infoSideBar" />
  </Transition>
  <Transition name="modal">
    <NfcModal v-if="modal.nfcModal" />
  </Transition>
</template>
