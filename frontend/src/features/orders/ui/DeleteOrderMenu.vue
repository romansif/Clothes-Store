<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { Icon } from "@iconify/vue";
import { useDeleteOrders } from "@/features/orders";
import { useConfirmDelete } from "@/shared/ui/base-delete";
import {
  Menu,
  MenuItems,
  MenuItem,
  MenuButton,
} from "@headlessui/vue";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n()
const { askDelete } = useConfirmDelete();
const { deleteOrders } = useDeleteOrders()
</script>

<template>
  <Menu as="div" class="relative inline-block font-montserrat">
    <MenuButton
        class="inline-flex w-full justify-center gap-x-1.5 text-sm font-semibold inset-ring-1 inset-ring-white/5 transition duration-400"
    >
      <Icon icon="at-icons:ellipsis-vertical" class="cursor-pointer w-5 h-5" />
    </MenuButton>
    <transition
        enter-active-class="transition ease-out duration-100"
        enter-from-class="transform opacity-0 scale-95"
        enter-to-class="transform scale-100"
        leave-active-class="transition ease-in duration-75"
        leave-from-class="transform scale-100"
        leave-to-class="transform opacity-0 scale-95"
    >
      <MenuItems class="absolute right-0 z-10 mt-2 w-46 origin-top-right divide-y rounded-xl border border-gray-300 bg-white">
        <div class="py-1">
          <MenuItem>
            <UiButton
                :name="t('orders.deleteOrders')"
                tone="inkLink"
                class="text-start px-4 py-2 text-sm font-normal"
                @click="askDelete('DELETE_ORDERS', deleteOrders)"
            />
          </MenuItem>
        </div>
      </MenuItems>
    </transition>
  </Menu>
</template>

<style scoped>

</style>