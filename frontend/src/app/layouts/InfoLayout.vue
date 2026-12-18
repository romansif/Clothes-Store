<template>
  <div class="font-montserrat flex min-h-screen flex-col bg-black text-white">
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
    <NfcModal v-if="nfcModal" />
  </Transition>
</template>

<script setup lang="ts">
import { useSideBarStore } from "@/widgets/navigation";
import { InfoNavBar, InfoSideBar } from "@/widgets/navigation";
import { InfoFooter } from "@/widgets/footer";
import { NfcModal } from "@/shared/ui/nfc-modal";
import { nfcModal } from "@/shared/ui/nfc-modal";

const store = useSideBarStore();
</script>
