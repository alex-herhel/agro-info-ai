import type { ChatEvent } from "@/common/types";

type Block = Extract<ChatEvent, { type: "result" }>["blocks"][number];
export type Blocks = Block[];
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

export type ChartGroup = { charts: Chart[]; source: string };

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
  text: string;
  answer?: Answer;
  chartGroup?: ChartGroup | null;
  costSummary?: CostSummary | null;
};

export type Message = Reply & { id: number; author: "user" | "assistant" };

/** The reply while the model writes it. It is laid out as the final message, so the text does not jump. */
export type Draft = { text: string; answer: string };

/** What the server is doing while the chat waits. */
export type WaitingStage = Extract<ChatEvent, { type: "stage" }>["stage"];
