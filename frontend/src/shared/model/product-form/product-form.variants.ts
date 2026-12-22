export const baseSelectClass = (text: string | object) => [
  "w-full border border-gray-300 rounded-sm outline-none px-5 py-5 text-sm bg-white appearance-none text-[#6B6B6B]",
  text ? "text-black" : "",
];

export const SKU_CLASS = `uppercase border border-gray-300 rounded-sm outline-none px-6 py-5 
    text-sm bg-white transition duration-400 font-montserrat`;

export const PRODUCT_FORM_ERROR_CLASS = "border-red-500";
