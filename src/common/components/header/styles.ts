import { focusRingStyle } from "@/common/styles";

export const headerContainerStyle =
  "flex items-center justify-between border-b border-stone-200 bg-white px-4 py-2";
export const headerLogoStyle = "flex items-center gap-2 text-lg font-bold tracking-tight text-green-800";
export const headerLogoIconStyle = "size-8";
export const headerActionsStyle = "flex items-center gap-1";

export const languageGroupStyle = "flex gap-1";
export const languageButtonStyle = `size-9 cursor-pointer rounded-md border border-stone-300 bg-white text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100 aria-pressed:border-green-700 aria-pressed:bg-green-700 aria-pressed:text-white ${focusRingStyle}`;
