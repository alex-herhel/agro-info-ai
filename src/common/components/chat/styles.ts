import { focusBorderWithinStyle, focusRingStyle, inputStyle } from "@/common/styles";

import type { Chart, Message } from "./types";

export const chatPanelStyle =
  "flex h-1/2 min-h-0 flex-col gap-3 overflow-y-auto border-t border-stone-200 bg-white p-4 md:h-auto md:w-90 md:border-t-0 md:border-l";
export const chatTitleStyle = "font-semibold";
export const chatLockedStyle = "text-sm text-amber-800";

export const composerBoxStyle = `relative grid shrink-0 gap-2 rounded-lg border border-stone-300 bg-white p-1.5 ${focusBorderWithinStyle}`;
export const composerDragOverStyle = "border-dashed border-green-700";
export const composerRowStyle = "flex items-center gap-1.5";
export const composerFieldStyle = "relative min-w-0 flex-1";
export const composerInputStyle = "w-full bg-transparent py-2 text-sm outline-hidden";
export const composerErrorStyle = "px-1.5 pb-1 text-sm text-red-700";
export const composerDropHintStyle =
  "pointer-events-none absolute inset-0 flex items-center justify-center rounded-lg bg-green-50 text-sm font-medium text-green-800";

export const hintContainerStyle =
  "pointer-events-none absolute inset-0 flex items-center overflow-hidden text-sm text-stone-500";
export const hintAnimatedStyle = "animate-hint truncate motion-reduce:hidden";
export const hintStaticStyle = "hidden truncate motion-reduce:block";

const iconButtonStyle = `flex shrink-0 cursor-pointer items-center justify-center rounded-md text-stone-600 transition-colors enabled:hover:bg-stone-200 disabled:cursor-not-allowed disabled:opacity-50 ${focusRingStyle}`;

export const attachmentChipStyle =
  "flex max-w-full min-w-0 items-center gap-2 rounded-md border border-stone-200 bg-stone-100 px-2 py-1 text-sm text-stone-800";
export const attachmentNameStyle = "min-w-0 flex-1 truncate";
export const attachmentSizeStyle = "shrink-0 text-xs text-stone-500";
export const attachmentRemoveStyle = `${iconButtonStyle} size-6`;
export const attachmentAttachStyle = `${iconButtonStyle} size-9`;

export const noticeContainerStyle =
  "grid gap-1 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950";
export const noticeTitleStyle = "font-semibold";
export const noticeCounterStyle = "font-medium";

export const keyContainerStyle = "grid gap-2 rounded-lg border border-stone-200 p-3 text-sm";
export const keyRowStyle = "flex items-center gap-2";
export const keyInputStyle = `${inputStyle} flex-1`;
export const keyIsSetStyle = "flex-1 font-medium text-green-800";
export const keyErrorStyle = "text-red-700";
export const keySafetyStyle = "text-xs text-stone-500";

export const messageListStyle = "relative flex min-h-32 flex-1 flex-col gap-2 overflow-y-auto";
export const messageItemStyle =
  "grid max-w-[90%] gap-2 rounded-lg px-3 py-2 text-sm wrap-anywhere whitespace-pre-wrap";

const authorUserStyle = "self-end bg-green-700 text-white";
const authorAssistantStyle = "self-start bg-stone-100";

export const authorStyles: Record<Message["author"], string> = {
  user: authorUserStyle,
  assistant: authorAssistantStyle,
};

export const chartGroupStyle = "grid gap-3 whitespace-normal";
export const chartFigureStyle = "grid min-w-0 gap-1";
export const chartTitleStyle = "font-semibold";
export const chartDetailsStyle = "text-xs text-stone-600";
export const chartSourceStyle = "text-xs text-stone-600";
export const chartAreaStyle = "h-32 w-full min-w-0";
export const chartZeroLineStyle = "[&_line]:stroke-stone-500";

const chartTemperatureStyle = "[&_path]:fill-amber-600";
const chartPrecipitationStyle = "[&_path]:fill-sky-700";
const chartFrostStyle = "[&_path]:fill-indigo-500";

export const chartBarStyles: Record<Chart["metric"], string> = {
  temperature: chartTemperatureStyle,
  precipitation: chartPrecipitationStyle,
  frost_days: chartFrostStyle,
};
