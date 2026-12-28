import { focusRingStyle } from "@/common/styles";

import type { Side } from "./types";

const movingStyle = "transition-all duration-300 motion-reduce:transition-none";

export const tourButtonStyle = `size-9 cursor-pointer rounded-md border border-stone-300 bg-white text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100 ${focusRingStyle}`;

export const tourLayerStyle = "absolute inset-0 z-20 overflow-hidden";
export const tourSpotlightStyle = "absolute inset-0";
export const tourShadeStyle = `absolute bg-stone-950/60 backdrop-blur-[2px] ${movingStyle}`;

export const handPlaceStyle = `absolute size-10 ${movingStyle}`;
export const handPointingDownStyle = "rotate-180";
export const handIconStyle =
  "size-full animate-point fill-amber-300 stroke-stone-900 stroke-[1.5] drop-shadow-md motion-reduce:animate-none";

export const guideContainerStyle = "absolute left-0 flex max-w-full items-end gap-3 p-3 md:gap-4 md:p-4";
export const guideMascotStyle = "w-20 shrink-0 md:w-40";
export const guideBubbleStyle =
  "relative grid w-80 min-w-0 gap-3 rounded-xl bg-white p-3 text-sm shadow-lg md:mb-6 md:p-4";
export const guideTailStyle = "absolute bottom-6 -left-1.5 size-3 rotate-45 bg-white";
export const guideTextStyle = "pr-7";
export const guideCloseStyle = `absolute top-2 right-2 flex size-7 cursor-pointer items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-200 ${focusRingStyle}`;
export const guideControlsStyle = "flex flex-wrap items-center gap-2";
export const guideCounterStyle = "mr-auto text-xs whitespace-nowrap text-stone-500";

const guideSideTopStyle = "top-0";
const guideSideBottomStyle = "bottom-0";

export const guideSideStyles: Record<Side, string> = {
  top: guideSideTopStyle,
  bottom: guideSideBottomStyle,
};
