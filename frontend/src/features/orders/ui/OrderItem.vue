<template>
  <li class="border-b border-gray-300">
    <div class="flex gap-3 p-4 sm:gap-5 sm:px-4 sm:py-8">
      <div v-if="item.images" class="h-32 w-24 shrink-0 overflow-hidden rounded sm:h-48 sm:w-40 lg:h-60 lg:w-50">
        <img
          :src="orderPreview(item).value"
          alt=""
          class="h-full w-full object-cover transition duration-400 hover:scale-110"
        />
      </div>
      <div class="flex min-w-0 flex-1 flex-col gap-4 sm:gap-5">
        <div class="flex flex-col gap-3 sm:flex-row sm:justify-between sm:gap-10">
          <div class="flex min-w-0 flex-col gap-2.5">
            <div class="flex flex-col gap-2.5">
              <div class="flex items-center gap-2">
                <span class="font-montserrat text-base font-semibold sm:text-lg">{{ props.item.id.slice(0, 8) }}</span>
                <div class="group relative">
                  <button type="button" :aria-label="t('orders.copyTracking')" @click="copyText(props.order.id)">
                    <img :src="copy_btn" alt="" class="w-5 cursor-pointer" />
                  </button>
                  <span
                    class="pointer-events-none absolute top-full left-0 z-10 mt-1 w-max max-w-56 rounded-xl bg-[rgba(0,0,0,0.8)] px-2 py-1 text-xs text-white opacity-0 transition duration-200 group-hover:opacity-100"
                  >
                    {{ t("orders.copyTracking") }}
                  </span>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span
                  :class="[
                    'text-base font-medium sm:text-lg',
                    props.item.status === 'Cancelled' ? 'font-semibold text-[#A3A3A3] line-through' : 'text-black',
                  ]"
                >
                  {{ props.item.title }}
                </span>
                <span :class="orderStatusVariants(props.item.status)">
                  {{ t(`orders.status.${props.order.status}`) }}
                </span>
              </div>
            </div>
            <span
              v-if="props.item.status !== 'Cancelled'"
              class="no-scrollbar max-h-30 max-w-170 break-after-all overflow-y-auto text-sm text-[#A3A3A3]"
            >
              {{ props.item.description }}
            </span>
            <div v-else class="flex flex-col gap-2.5 text-sm font-normal text-[#A3A3A3]">
              <OrderStatus :item="props.item" />
              <span>{{ t("orders.causeReplace") }} [ {{ props.item.cause_replace }} ]</span>
            </div>
          </div>
          <div class="flex flex-col gap-1.5 sm:items-end sm:gap-2.5">
            <OrderStatus v-if="props.item.status !== 'Cancelled'" :item="props.item" />
            <div
              :class="[
                'font-montserrat flex shrink-0 items-center gap-2.5',
                props.item.status === 'Cancelled' ? 'text-sm text-[#A3A3A3] line-through' : 'text-black',
              ]"
            >
              <span
                :class="['font-bold', props.item.status === 'Cancelled' ? 'text-sm font-medium' : 'text-lg sm:text-xl']"
              >
                $ {{ props.item.price }}
                <span class="text-sm text-[#A3A3A3]"> x {{ t("common.pcs", item.quantity) }} </span>
              </span>
            </div>
          </div>
        </div>
        <div class="mt-auto flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
          <div v-if="props.item.status !== 'Cancelled'" class="flex flex-wrap gap-2 text-sm sm:gap-2.5 sm:text-base">
            <div
              v-for="chip in chips"
              :key="chip.key"
              class="flex items-center gap-1.5 rounded-lg bg-[#F0F0F0] px-3 py-1"
            >
              <span>{{ chip.label }}</span>
              <span class="font-semibold">{{ chip.value }}</span>
              <span
                v-if="chip.hex"
                class="h-5 w-5 rounded-full border border-[#A3A3A3]"
                :style="{ background: chip.hex }"
              ></span>
            </div>
          </div>
          <div v-else class="flex flex-wrap gap-x-3 gap-y-1 text-sm font-normal text-[#A3A3A3]">
            <span v-for="chip in chips" :key="chip.key">{{ chip.label }} {{ chip.value }}</span>
          </div>
          <OrderItemActions :order="props.order" :item="props.item" />
        </div>
      </div>
    </div>
    <Transition name="modal">
      <CreateReview v-if="actions.reviewFormModal" />
    </Transition>
  </li>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useOrder, orderStatusVariants } from "@/features/orders";
import { useReviewFormModalStore } from "@/features/orders";
import { OrderItemActions, CreateReview } from "@/features/orders";
import { OrderStatus } from "@/entities/order";
import type { OrderProps, OrderPosition } from "@/shared/model";

import copy_btn from "@/assets/icons/squares/copy.svg";

const props = defineProps<{
  order: OrderProps;
  item: OrderPosition;
}>();

const { t } = useI18n();
const actions = useReviewFormModalStore()
const { orderPreview, copyText } = useOrder();


const chips = computed(() => [
  { key: "size", label: t("orders.size"), value: props.item.size },
  { key: "color", label: t("orders.color"), value: props.item.color.colorName, hex: props.item.color.hex },
  { key: "category", label: t("orders.category"), value: props.item.category },
  { key: "material", label: t("orders.material"), value: props.item.material },
  { key: "gender", label: t("orders.gender"), value: props.item.gender },
]);
</script>
