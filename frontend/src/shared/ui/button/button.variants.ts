import type { ButtonTone } from "@/shared/ui/button";

const base = "transition duration-400 transform cursor-pointer";
const info = "border border-white/30 text-white/70 hover:border-white hover:bg-white hover:text-black";

const wine = {
  solid: "bg-[#722f37] text-white hover:bg-[#5a252c]",
  outline: "border border-[#722f37] text-[#722f37] hover:bg-[#722f37] hover:text-white",
};

const gold = {
  solid: "bg-[#8c6a3f] text-white hover:bg-[#735432]",
  soft: "bg-[#f7f1e8] text-[#8c6a3f] hover:bg-[#efe3d0]",
};

const ink = {
  base: "bg-white text-black border border-white",
  solid: "bg-black text-white border border-black hover:bg-white hover:text-black",
  outline: "border border-[#A3A3A3] text-black hover:bg-black hover:text-white",
  soft: "border border-[#D9D9D9] hover:bg-white hover:border-[#722f37] hover:text-[#722f37]",
  link: "text-[#6B6B6B] hover:text-[#722f37]",
  disabled: "bg-[#A3A3A3] text-white disabled:cursor-not-allowed",
};

const status = {
  danger: "bg-[#a8433b] text-white hover:bg-[#8c342e] text-center w-28 py-3.5 font-medium text-xs",
  success: "bg-[#3e6b55] text-white hover:bg-[#315544] text-center w-28 py-3.5 font-medium text-xs",
};

export const BUTTON_BASE = `${base} w-full rounded-full font-semibold disabled:cursor-not-allowed disabled:opacity-60`;

export const BUTTON_TONE_CLASSES: Record<ButtonTone, string> = {
  info,
  wine: wine.solid,
  wineOutline: wine.outline,
  gold: gold.solid,
  goldSoft: gold.soft,
  ink: ink.solid,
  inkBase: ink.base,
  inkOutline: ink.outline,
  inkSoft: ink.soft,
  inkLink: ink.link,
  inkDisabled: ink.disabled,
  danger: status.danger,
  success: status.success,
  plain: "",
};

