import ordersIcon from "@/assets/icons/profile/orders.svg";
import activeOrdersIcon from "@/assets/icons/profile/active-orders.svg";
import cardsIcon from "@/assets/icons/profile/cards.svg";
import addressesIcon from "@/assets/icons/profile/addresses.svg";
import productsIcon from "@/assets/icons/profile/products.svg";
import sellerOrdersIcon from "@/assets/icons/profile/seller-orders.svg";
import createIcon from "@/assets/icons/profile/create.svg";
import confidentialIcon from "@/assets/icons/profile/confidential.svg";

import type { TabIcon } from "@/entities/profile";

export const ICONS: Record<TabIcon, string> = {
    order: ordersIcon,
    activeOrder: activeOrdersIcon,
    savedCard: cardsIcon,
    savedAddress: addressesIcon,
    sellerProduct: productsIcon,
    sellerOrder: sellerOrdersIcon,
    createProduct: createIcon,
    confidential: confidentialIcon
}