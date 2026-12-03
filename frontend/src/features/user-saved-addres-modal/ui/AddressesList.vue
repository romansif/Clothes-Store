<template>
  <TransitionGroup name="list" tag="ul" class="no-scrollbar grid h-92.5 grid-cols-1 overflow-y-auto sm:grid-cols-2 pb-4">
    <AddressItem
      v-for="address in userAddresses"
      :key="address.id"
      :address="address"
      @delete-address="onDelete"
      @update-address="openEditAddress"
    />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { openEditAddress } from "@/shared/lib";
import { useSavedAddressesData } from "@/shared/lib";
import { AddressItem } from "@/entities/user-address";
import { useDeleteAddress } from "@/features/user-saved-addres-modal";

const { userAddresses } = useSavedAddressesData();
const { askDelete } = useConfirmDelete();
const { deleteAddressItem } = useDeleteAddress()

const onDelete = (address_id: string) => {
  askDelete('DELETE_SAVED_ADDRESS', () => deleteAddressItem(address_id))
}
</script>
