import type { ChatEvent } from "@/common/types";

export type ServerResult = Extract<ChatEvent, { type: "result" }>;
type Block = ServerResult["blocks"][number];
export type ChartBlock = Extract<Block, { type: "chart" }>;
export type TextBlock = Extract<Block, { type: "text" }>;
export type CostBlock = Extract<Block, { type: "cost" }>;

/** The value of a month in one year and its average over all years of the chart. */
export type ChartPoint = { month: string; value: number; average: number };

export type ChartYear = {
  year: number;
  annualText: string;
  description: string;
  points: ChartPoint[];
};

/** The texts are ready, so a chart keeps the language it was created in. */
export type Chart = {
  metric: ChartBlock["metric"];
  title: string;
  yearLabel: string;
  averageLabel: string;
  /** The oldest first. */
  years: ChartYear[];
};

/** `sourceLabel` and `source` are the texts before and after the link to the weather source. */
export type ChartGroup = { charts: Chart[]; sourceLabel: string; source: string };

export type CostStep = { name: string; details: string; price: string };

/** The texts are ready, as in a chart. */
export type CostSummary = {
  title: string;
  steps: CostStep[];
  totalLabel: string;
  total: string;
  note: string;
};

/** What the model wrote and the note of the app under it. An answer without charts has no note. */
export type Answer = { text: string; note?: string };

/** A message with charts takes more room than the text of its author. */
export type MessagePlace = Message["author"] | "charts";

/** What the server or the app says to a message. */
export type Reply = {
  /** Marks the prepared example. */
  label?: string;
  text: string;
  answer?: Answer;
  chartGroup?: ChartGroup | null;
  costSummary?: CostSummary | null;
};

export type Message = Reply & { id: number; author: "user" | "assistant" };

/** Why the chat takes no questions. The texts are the warnings with the same codes. */
export type LockReason = "no_requests_left" | "budget_reached";

/** What the server is doing while the chat waits. */
export type WaitingStage = Extract<ChatEvent, { type: "stage" }>["stage"];
