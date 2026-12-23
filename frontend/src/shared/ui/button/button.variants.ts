import type { ButtonSize, ButtonTone, ButtonVariant } from "./button.types";

export const base = "transition duration-400 transform cursor-pointer";
export const baseSquare = "rounded-xl transition duration-400 transform cursor-pointer";

export const info = "border border-white/30 text-white/70 hover:border-white hover:bg-white hover:text-black";

export const wine = {
  solid: "bg-[#722f37] text-white hover:bg-[#5a252c]",
  outline: "border border-[#722f37] text-[#722f37] hover:bg-[#722f37] hover:text-white",
};

export const gold = {
  solid: "bg-[#8c6a3f] text-white hover:bg-[#735432]",
  soft: "bg-[#f7f1e8] text-[#8c6a3f] hover:bg-[#efe3d0]",
};

export const ink = {
  base: "bg-white text-black border border-white",
  solid: "bg-black text-white border border-black hover:bg-white hover:text-black",
  outline: "border border-[#A3A3A3] text-black hover:bg-black hover:text-white",
  soft: "border border-[#D9D9D9] hover:bg-white hover:border-[#722f37] hover:text-[#722f37]",
  link: "text-[#6B6B6B] hover:text-[#722f37]",
  disabled: "bg-[#A3A3A3] text-white disabled:cursor-not-allowed",
};

export const status = {
  danger: "bg-[#a8433b] text-white hover:bg-[#8c342e]",
  success: "bg-[#3e6b55] text-white hover:bg-[#315544]",
};

// ───────────── НОВОЕ ─────────────
export const BUTTON_BASE = `${base} rounded-full font-semibold disabled:cursor-not-allowed disabled:opacity-60`;

export const BUTTON_TONE_CLASSES: Record<ButtonTone, string> = {
  ink: ink.solid,
  white: ink.base,
  inkOutline: ink.outline,
  soft: ink.soft,
  link: ink.link,
  wine: wine.solid,
  wineOutline: wine.outline,
  gold: gold.solid,
  info,
  danger: status.danger,
  success: status.success,
  plain: "",
};

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  none: "",
  sm: "px-5 py-2 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-5 text-base",
};

// ───────────── УСТАРЕВШЕЕ (удалить после переноса кнопок) ─────────────
export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  login: `${base} ${ink.solid} rounded-full w-full px-6 py-3.5 mt-6 font-semibold text-start`,
  register: `${base} ${ink.solid} rounded-full w-full px-6 py-3.5 mt-6 font-semibold text-start`,
  changeRegister: `${base} ${ink.link} rounded-full text-center text-sm`,
  profileForm: `${base} ${ink.solid} rounded-full w-[230px] px-6 py-3.5 font-semibold text-start`,
  toggleAvatar: `${base} ${ink.solid} rounded-full px-8 py-3.5 font-semibold text-start`,
  refresh: `${base} ${ink.solid} rounded-full px-4 py-2 mt-5`,
  reload: `${base} ${ink.solid} rounded-full flex gap-2 items-center w-38 px-5 py-2 text-xl`,
  catalog: `${base} ${ink.outline} rounded-full w-38 py-2 text-xl`,
  sendCode: `${base} ${ink.base} rounded-full w-full p-4 font-medium text-start`,

  useProduct: `${base} ${wine.solid} rounded-full px-10 py-5 font-semibold text-center uppercase tracking-wider text-sm shadow-md md:w-full`,
  addToCart: `${base} ${wine.solid} rounded-full w-full font-semibold text-sm py-5 lg:block`,
  addToOrder: `${base} ${wine.solid} rounded-full w-full font-semibold py-4 mt-8`,
  checkOut: `${base} ${wine.solid} rounded-full w-full font-semibold text-start px-3 py-2 text-sm md:w-[365px] lg:w-[246px]`,
  useOrder: `${base} ${wine.solid} rounded-full w-fit h-fit px-15 py-5 font-medium text-sm text-start`,
  replaceAndReview: `${base} ${wine.solid} rounded-full text-center py-4 px-6 font-semibold`,
  viewMyOrders: `${base} ${wine.solid} rounded-full w-full py-3 font-medium sm:w-87`,
  useItemOrder: `${base} ${wine.outline} rounded-full h-fit w-full sm:w-auto sm:flex-1 px-4 py-3 font-medium text-sm text-center whitespace-nowrap`,
  useSendMessage: `${base} ${wine.outline} rounded-full h-fit w-full px-4 py-3 font-medium text-sm text-center whitespace-nowrap`,
  paymentSuccess: `${base} ${wine.outline} rounded-full w-full py-3 font-medium sm:w-87`,
  "editAddress&Card": `${base} ${wine.solid} rounded-full w-56 py-4 sm:ml-auto`,

  exitClose: `${base} ${gold.solid} rounded-full w-fit h-fit ml-auto px-10 py-2 font-medium text-xs text-start`,
  stackInfo: `${base} ${gold.solid} rounded-full w-fit h-fit ml-auto px-18.5 py-2 font-medium text-start sm:px-14.5 md:px-20 md:py-4`,

  acceptStatus: `${baseSquare} ${ink.solid} rounded-full w-full py-2.5 text-lg`,
  sellerItemDetails: `${baseSquare} ${ink.outline} rounded-full w-38 py-2.5 text-lg`,
  loadReviews: `${base} ${ink.soft} rounded-full w-150 p-2.5 font-semibold`,
  profileMenu: `${base} ${ink.link} rounded-full block px-4 py-2 text-sm`,
  outOfStack: `${base} ${ink.disabled} rounded-full w-full py-4 font-semibold`,
  nearField: `${base} ${info} rounded-full px-8 py-4 font-semibold`,
  socialMedia: `${base} ${info} rounded-full px-6 py-3 font-medium`,

  cancel: `${base} ${status.danger} rounded-full text-center w-28 py-3.5 font-medium text-xs`,
  confirm: `${base} ${status.success} rounded-full text-center w-28 py-3.5 font-medium text-xs`,

  closeNotify: `absolute top-3 right-3 flex h-7 w-7 cursor-pointer items-center justify-center text-white/60`,
  forgotPassword: `${base} ml-auto text-xs text-[#6B6B6B] hover:text-gray-700`,
  backToSignIn: `${base} text-[#7f8696] text-sm border-b-2 border-[#7f8696] w-fit`,
};
