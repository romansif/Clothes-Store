<template>
  <Transition name="modal">
    <ChangeAvatarModal v-if="profileModal.avatarModal" />
  </Transition>
  <Transition name="modal">
    <SavedAddressModal v-if="profileModal.savedAddresses" />
  </Transition>
  <Transition name="modal">
    <EditAddressModal v-if="addressModal.editAddressModal" />
  </Transition>
  <Transition name="modal">
    <SavedPaymentModal v-if="profileModal.savedPaymentCard" />
  </Transition>
  <Transition name="modal">
    <EditCardModal v-if="paymentModal.editCardModal" />
  </Transition>
  <Transition name="modal">
    <ProfileDataModal v-if="profileModal.confidentialityData" />
  </Transition>
  <Transition name="modal">
    <DeleteModal v-if="baseDelete.state.open" />
  </Transition>
</template>

<script setup lang="ts">
import { useBaseDeleteStore } from "@/shared/ui/base-delete";
import { useAddressEditStore, usePaymentEditStore } from "@/shared/lib";
import { SavedPaymentModal } from "@/features/user-saved-payment-cards-modal";
import { ProfileDataModal } from "@/features/profile-data";
import { SavedAddressModal } from "@/features/user-saved-addres-modal";
import { DeleteModal } from "@/shared/ui/base-delete";
import { ChangeAvatarModal } from "@/features/profile-change-avatar";
import { EditAddressModal } from "@/features/edit-saved-address";
import { EditCardModal } from "@/features/edit-saved-card";
import { useProfileModalStore } from "@/shared/model";

const baseDelete = useBaseDeleteStore();
const addressModal = useAddressEditStore();
const paymentModal = usePaymentEditStore();
const profileModal = useProfileModalStore();
</script>
