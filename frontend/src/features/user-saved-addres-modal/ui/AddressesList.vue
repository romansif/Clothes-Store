<script setup lang="ts">
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { useAddressEditStore } from "@/shared/lib";
import { useSavedAddressesData } from "@/shared/lib";
import { AddressItem } from "@/entities/user-address";
import { useDeleteAddress } from "@/features/user-saved-addres-modal";

const addressModal = useAddressEditStore();
const { askDelete } = useConfirmDelete();
const { userAddresses } = useSavedAddressesData();
const { deleteAddressItem } = useDeleteAddress();

const onDelete = (address_id: string) => {
  askDelete("DELETE_SAVED_ADDRESS", () => deleteAddressItem(address_id));
};
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="no-scrollbar grid gap-4 h-92.5 overflow-y-auto pb-4 sm:grid-cols-2">
    <AddressItem
      v-for="address in userAddresses"
      :key="address.id"
      :address="address"
      @delete-address="onDelete"
      @update-address="addressModal.openEditAddress"
    />
  </TransitionGroup>
</template>
