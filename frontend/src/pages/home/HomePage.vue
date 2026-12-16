<template>
  <div class="bg-[#F0F0F0]">
    <NavBar :user="user" />
    <div class="p-4 md:p-5 lg:p-6">
      <HomeSlider />
      <MainHome />
    </div>
    <Transition name="sidebar">
      <AsideFilterProducts v-if="filterAside" />
    </Transition>
  </div>
  <Footer />
  <Transition name="modal">
    <NfcModal v-if="nfcModal" />
  </Transition>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { filterAside } from "@/widgets/filter-product";
import { HomeSlider, MainHome } from "@/widgets/home";
import { AsideFilterProducts } from "@/widgets/filter-product";
import { NavBar } from "@/widgets/navigation";
import { Footer } from "@/widgets/footer";
import { NfcModal } from "@/shared/ui/nfc-modal";
import { nfcModal } from "@/shared/ui/nfc-modal/toggle-nfc";

const { user } = useUserData();
</script>
