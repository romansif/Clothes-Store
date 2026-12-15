import type { ShippingMethodVariant } from "@/shared/ui/shipping-method";

export const SHIPPING_METHOD_VARIANTS: Record<ShippingMethodVariant, string> = {
  default: `flex justify-between items-center px-3 py-6 border border-gray-400 rounded-xl
        transition duration-400 bg-gray-50 hover:bg-white font-montserrat`,
  checked: `bg-white`,
  error: `bg-white border-red-500`,
};
