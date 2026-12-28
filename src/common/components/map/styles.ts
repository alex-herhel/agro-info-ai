import { focusBorderWithinStyle } from "@/common/styles";

export const toolbarContainerStyle =
  "flex flex-wrap items-center gap-2 border-b border-stone-200 bg-white px-4 py-2";

export const selectContainerStyle = "flex min-w-0 items-center gap-2 text-sm font-medium text-stone-700";
/** Keeps the height of the closed control, so the open list covers the map and moves nothing. */
export const selectPlaceStyle = "relative h-9.5 w-72 min-w-0";
export const selectBoxStyle = `absolute inset-x-0 top-0 z-10 overflow-hidden rounded-lg border border-stone-300 bg-white font-normal text-stone-900 has-disabled:bg-stone-100 has-aria-expanded:shadow-lg ${focusBorderWithinStyle}`;
export const selectTriggerStyle =
  "flex h-9 w-full cursor-pointer items-center gap-3 pr-4 pl-3 text-left outline-hidden disabled:cursor-not-allowed disabled:opacity-50";
export const selectValueStyle = "flex-1 truncate";
export const selectChevronStyle =
  "size-4 shrink-0 fill-none stroke-stone-500 stroke-2 transition-transform in-aria-expanded:rotate-180 motion-reduce:transition-none";
export const selectListStyle =
  "max-h-[min(18rem,45dvh)] overflow-y-auto overscroll-contain border-t border-stone-200 py-1 transition-[max-height] duration-200 starting:max-h-0 motion-reduce:transition-none";

export const optionItemStyle =
  "cursor-pointer px-3 py-1.5 aria-selected:font-semibold aria-selected:text-green-800";
export const optionActiveStyle = "bg-stone-100";

export const mapContainerStyle = "relative min-h-0 min-w-0 flex-1";
export const mapCanvasStyle = "h-full w-full";

export const statusContainerStyle =
  "absolute top-3 left-3 grid max-w-80 gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-sm shadow-md empty:hidden";
export const statusAreaStyle = "font-semibold";
export const statusErrorStyle = "font-medium text-red-700";
export const statusWarningStyle = "rounded bg-amber-100 px-2 py-1 text-amber-950";
export const statusWarningListStyle = "list-disc pl-5";
export const statusDetailStyle = "text-xs text-stone-500";
