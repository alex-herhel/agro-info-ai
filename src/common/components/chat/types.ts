import type { ChatResponse, Language, OblastCode } from "@/common/types";

/** Only the details shown in the chat: the file itself is never read or kept. */
export type Attachment = {
  name: string;
  size: number;
};

export type AttachmentError = "tooMany" | "type" | "size";
export type KeyError = "format" | "loginToken";

type Block = ChatResponse["blocks"][number];
export type SelectionBlock = Extract<Block, { type: "selection" }>;
export type ChartBlock = Extract<Block, { type: "chart" }>;

export type ChartPoint = { month: string; value: number };

/** The texts are ready, so a chart keeps the language it was created in. */
export type Chart = {
  metric: ChartBlock["metric"];
  title: string;
  years: string;
  annual: string;
  description: string;
  points: ChartPoint[];
};

export type ChartGroup = { charts: Chart[]; source: string };

export type Message = {
  id: number;
  author: "user" | "assistant";
  text: string;
  chartGroup?: ChartGroup | null;
  attachment?: Attachment | null;
};

export type Reply = {
  text: string;
  chartGroup?: ChartGroup | null;
  isCounted: boolean;
};

/** The selection as the server understood it. */
export type ServerSelection = SelectionBlock["selection"];

export type GetOblastName = (code: OblastCode, language: Language) => string;
