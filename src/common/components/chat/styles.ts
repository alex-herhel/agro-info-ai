import {
  buttonSecondaryStyle,
  focusBorderWithinStyle,
  focusRingStyle,
  textLinkStyle,
} from "@/common/styles";

import type { Message, MessagePlace } from "./types";

/** `group-data-expanded/chat:` styles work in the full page chat. There everything is in one centred column. */
const chatColumnStyle =
  "group-data-expanded/chat:mx-auto group-data-expanded/chat:w-full group-data-expanded/chat:max-w-3xl";

/** The place of the chat in the page. */
export const chatSlotStyle = "flex h-1/2 min-h-0 flex-col md:h-auto md:w-90";
/** The panel itself scrolls only on a very short screen, where the title and the form do not fit. */
export const chatPanelStyle =
  "group/chat flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto bg-white p-4";
export const chatDockedStyle = "border-t border-stone-200 md:border-t-0 md:border-l";
/** Covers the area between the header and the footer. */
export const chatExpandedStyle = "absolute inset-0 z-10";
export const chatHeaderStyle = `flex shrink-0 items-center justify-between gap-2 ${chatColumnStyle}`;
export const chatTitleStyle = "font-semibold";
/** The side margins put the scrollbar at the edge of the panel. The paddings leave room for focus rings. */
export const chatScrollAreaStyle =
  "relative -mx-4 flex min-h-6 flex-1 scroll-py-1 flex-col gap-3 overflow-y-auto px-4 py-1 max-md:[@media(max-height:480px)]:min-h-32";
export const chatLockedStyle = `grid shrink-0 justify-items-start gap-2 text-sm text-amber-800 ${chatColumnStyle}`;
export const chatLockedLinksStyle = "flex flex-wrap gap-x-3 gap-y-1";
export const chatLinkStyle = textLinkStyle;

export const composerBoxStyle = `flex shrink-0 items-center gap-1.5 rounded-lg border border-stone-300 bg-white p-1.5 pl-3 ${focusBorderWithinStyle} ${chatColumnStyle}`;
export const composerFieldStyle = "relative min-w-0 flex-1";
export const composerInputStyle = "w-full bg-transparent py-2 text-sm outline-hidden";

export const hintContainerStyle =
  "pointer-events-none absolute inset-0 flex items-center overflow-hidden text-sm text-stone-500";
export const hintAnimatedStyle = "animate-hint truncate motion-reduce:hidden";
export const hintStaticStyle = "hidden truncate motion-reduce:block";

export const chatExpandStyle = `flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-stone-600 transition-colors hover:bg-stone-200 ${focusRingStyle}`;

export const noticeContainerStyle = `grid justify-items-start gap-1 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950 ${chatColumnStyle}`;
export const noticeTitleStyle = "font-semibold";
export const noticeCounterStyle = "font-medium";

/** In the middle of the notice or of the locked chat: both are grids. */
export const exampleButtonStyle = `${buttonSecondaryStyle} my-1 justify-self-center shadow-sm`;

export const messageListStyle = `flex flex-col gap-2 ${chatColumnStyle}`;
export const messageItemStyle = "grid gap-2 rounded-lg px-3 py-2 text-sm wrap-anywhere whitespace-pre-wrap";

export const messageLabelStyle = "text-xs font-semibold";

const messageUserPlaceStyle = "max-w-[90%] self-end";
const messageAssistantPlaceStyle = "max-w-[90%] self-start";
const messageChartsPlaceStyle =
  "max-w-[90%] self-start group-data-expanded/chat:w-full group-data-expanded/chat:max-w-full";

export const messagePlaceStyles: Record<MessagePlace, string> = {
  user: messageUserPlaceStyle,
  assistant: messageAssistantPlaceStyle,
  charts: messageChartsPlaceStyle,
};

const authorUserStyle = "bg-green-700 text-white";
const authorAssistantStyle = "bg-stone-100";

export const authorStyles: Record<Message["author"], string> = {
  user: authorUserStyle,
  assistant: authorAssistantStyle,
};

export const waitingContainerStyle = "flex items-center gap-2";
export const waitingDotsStyle = "flex gap-1";
export const waitingSlowStyle = "text-xs text-stone-600";

const waitingDotStyle =
  "size-1.5 rounded-full bg-stone-500 animate-pulse [animation-duration:1.2s] motion-reduce:animate-none";

export const waitingFirstDotStyle = waitingDotStyle;
export const waitingSecondDotStyle = `${waitingDotStyle} [animation-delay:0.2s]`;
export const waitingThirdDotStyle = `${waitingDotStyle} [animation-delay:0.4s]`;

export const chartGroupStyle = "grid gap-4 whitespace-normal";
export const chartFigureStyle = "grid min-w-0 gap-1";
export const chartHeaderStyle = "flex items-start justify-between gap-2";
export const chartTitleStyle = "font-semibold";
export const yearSelectStyle = `shrink-0 cursor-pointer rounded-md border border-stone-300 bg-white px-1.5 py-0.5 text-xs tabular-nums ${focusRingStyle}`;
export const chartDetailsStyle = "text-xs text-stone-600 tabular-nums";
export const chartAverageNoteStyle = "flex items-center gap-1.5 text-xs text-stone-600";
export const chartAverageKeyStyle = "h-0.5 w-4 shrink-0 bg-stone-800";
export const chartSourceStyle = "text-xs text-stone-600";
export const chartAreaStyle = "h-47.5 w-full min-w-0 group-data-expanded/chat:h-65";
export const chartBarStyle = "text-emerald-600";
export const chartAverageLineStyle = "text-stone-800";
export const chartGridStyle = "[&_line]:stroke-stone-300";
export const chartZeroLineStyle = "[&_line]:stroke-stone-500";

export const answerNoteStyle = "text-xs text-stone-600";

export const costContainerStyle =
  "grid gap-1.5 rounded-md border border-stone-200 bg-white p-2 text-xs whitespace-normal";
export const costTitleStyle = "font-semibold";
export const costRowStyle = "flex items-start justify-between gap-2";
export const costDetailsStyle = "text-stone-600";
export const costPriceStyle = "shrink-0 tabular-nums";
export const costTotalStyle = "border-t border-stone-200 pt-1.5 font-semibold";
