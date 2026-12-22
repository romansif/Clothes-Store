const baseTransition = "transition duration-500";
const baseRouteClass = "transition duration-500 text-[#6B6B6B]";

export const routeClass = `${baseRouteClass} hover:text-[#722f37] hover:scale-120`;

export const selectRouteClass = `${baseTransition} font-medium text-[#722f37] scale-120`;

export const sideRouteClass = `${baseRouteClass} text-lg hover:border-b-2`;

export const sideSelectRouteClass = `${baseTransition} text-xl font-medium text-[#722f37] border-b-2 w-fit`;

export const baseInfoRouteClass = `${baseTransition} font-semibold text-lg items-center gap-3 uppercase`;

export const infoRouteClass = `text-white/80 hover:scale-110 hover:text-white`;

export const infoSelectRouteClass = `scale-110 border-b-3 border-white text-white`;
