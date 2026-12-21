import type { ProductCardVariant } from "@/shared/ui/product-card";

export const SKELETON_GRID_VARIANTS = {
    main: `font-montserrat no-scrollbar mt-5 grid max-h-132.5 w-full grid-cols-2 gap-5
        overflow-y-auto sm:max-h-197.5 sm:grid-cols-2 sm:gap-8 md:max-h-200 md:gap-10 lg:grid-cols-3
        xl:mt-0 xl:max-h-116 xl:max-[1440px]:grid-cols-4`,

    favorite: `no-scrollbar grid h-145 gap-x-6 gap-y-10 overflow-y-auto sm:h-145 sm:grid-cols-2 sm:gap-5
      md:grid md:w-full md:grid-cols-2 md:gap-x-30 md:gap-y-15 lg:h-142.5 lg:grid-cols-3 lg:gap-15
      xl:h-125 xl:w-full xl:grid-cols-3 xl:gap-x-30`,

    cart: `no-scrollbar grid w-full grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:gap-x-10
    xl:max-h-117.5 xl:max-w-210 xl:grid-cols-2 xl:gap-x-20 xl:overflow-y-auto`,

    myProduct: `font-montserrat flex w-full flex-col items-center gap-12 px-4 sm:gap-16 sm:px-0 lg:gap-20`,

    season: `no-scrollbar mt-5 flex w-full gap-16.5 overflow-x-auto pt-5 whitespace-nowrap`,

    week: `no-scrollbar flex gap-10 overflow-x-auto pt-6 whitespace-nowrap xl:gap-22.5`,

    year: `no-scrollbar mt-10 flex gap-10 overflow-x-auto whitespace-nowrap xl:gap-40`,

} satisfies Record<ProductCardVariant, string>