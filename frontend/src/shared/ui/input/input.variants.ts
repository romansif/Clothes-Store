import type { InputVariant } from "@/shared/ui/input";

export const INPUT_VARIANT_CLASSES: Record<InputVariant, string> = {
  auth: `bg-[#D9D9D9]/40 w-full outline-none px-4 py-5 rounded-sm font-montserrat
        transition duration-400 hover:bg-gray-50 focus:bg-gray-50 placeholder:text-sm sm:placeholder:text-base`,
  forgotPassword: `bg-[#1f1f1f] w-full outline-none px-4 py-5 rounded-sm font-montserrat text-[#6B6B6B]
        transition duration-400 hover:bg-[#262626] focus:bg-[#262626] placeholder:text-[#6B6B6B]`,
  createProduct: `border border-gray-300 rounded-sm outline-none px-6 py-5 
        text-sm bg-white transition duration-400 font-montserrat`,
  confidentialityData: `h-16 w-full border border-gray-300 rounded-xl outline-none px-4 py-4 text-sm bg-[#D9D9D9]/40
        transition duration-400 hover:bg-gray-50 appearance-none font-montserrat`,
  otpPayment: `bg-[#1f1f1f] w-full outline-none px-4 py-5 rounded-sm font-montserrat text-[#6B6B6B]
        transition duration-400 hover:bg-[#262626] focus:bg-[#262626] placeholder:text-[#6B6B6B] sm:w-65`,
  editAddress: `bg-gray-50 border border-gray-400 transition duration-400 hover:bg-white focus:bg-white
                rounded-xl outline-none px-4 py-3 text-xs w-full font-montserrat`,
  editCard: `border border-gray-300 rounded-xl outline-none px-4 py-4 text-xs transition duration-400
        bg-gray-50 hover:bg-white appearance-none font-montserrat placeholder:text-sm`,
};

export const INPUT_ERROR_CLASS = `border border-red-500`;
