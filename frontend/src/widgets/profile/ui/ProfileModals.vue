<template>
  <Transition name="modal">
    <ChangeAvatarModal v-if="avatarModal" />
  </Transition>
  <Transition name="modal">
    <SavedAddressModal v-if="savedAddresses" />
  </Transition>
  <Transition name="modal">
    <EditAddressModal v-if="editAddressModal" />
  </Transition>
  <Transition name="modal">
    <SavedPaymentModal v-if="savedPaymentCard" />
  </Transition>
  <Transition name="modal">
    <EditCardModal v-if="editCardModal" />
  </Transition>
  <Transition name="modal">
    <ProfileDataModal v-if="confidentialityData" />
  </Transition>
  <Transition name="modal">
    <DeleteModal v-if="state.open" />
  </Transition>
</template>

<script setup lang="ts">
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { useProfileModals, editAddressModal, editCardModal } from "@/shared/lib";
import { avatarModal } from "@/shared/model";
import { SavedPaymentModal } from "@/features/user-saved-payment-cards-modal";
import { ProfileDataModal } from "@/features/profile-data";
import { SavedAddressModal } from "@/features/user-saved-addres-modal";
import { DeleteModal } from "@/shared/ui/base-delete";
import { ChangeAvatarModal } from "@/features/profile-change-avatar";
import { EditAddressModal } from "@/features/edit-saved-address";
import { EditCardModal } from "@/features/edit-saved-card";

const { state } = useConfirmDelete();
const { savedAddresses, savedPaymentCard, confidentialityData } = useProfileModals();
</script>
