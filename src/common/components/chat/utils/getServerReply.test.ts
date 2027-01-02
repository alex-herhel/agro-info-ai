import { expect, test } from "vitest";

import { CHAT_TEXTS } from "../texts";
import type { ServerResult } from "../types";

import { getServerReply } from "./getServerReply";

type Block = ServerResult["blocks"][number];

const { warnings, replies } = CHAT_TEXTS.en;

const CHART: Block = {
  type: "chart",
  metric: "temperature",
  series: [{ year: 2025, monthly: Array(12).fill(10), annual: 10 }],
};
const ANSWER: Block = { type: "text", text: "It suits wheat.", from_year: 2021, to_year: 2025 };
const COST: Block = {
  type: "cost",
  steps: [
    { name: "classify", model: "fake-model", input_tokens: 1000, output_tokens: 100, usd: 0.00015 },
    { name: "write_answer", model: "fake-model", input_tokens: 2000, output_tokens: 200, usd: 0.0003 },
  ],
  total_usd: 0.00045,
};

test("a full answer shows its text, its years, the charts and nothing else to read", () => {
  const reply = getServerReply({ type: "result", blocks: [CHART, ANSWER], is_counted: true }, "en");

  expect(reply.answer?.text).toBe("It suits wheat.");
  expect(reply.answer?.note).toContain("2021-2025");
  expect(reply.chartGroup?.charts).toHaveLength(1);
  expect(reply.text).toBe("");
});

test("the cost shows each step and the total", () => {
  const reply = getServerReply({ type: "result", blocks: [ANSWER, COST], is_counted: true }, "en");

  expect(reply.costSummary?.steps.map(({ price }) => price)).toEqual(["$0.00015", "$0.00030"]);
  expect(reply.costSummary?.total).toBe("$0.00045");
});

test.each([
  { isCounted: true, note: replies.counted },
  { isCounted: false, note: replies.notCounted },
])("a reply without an answer says why and whether it was counted: $isCounted", ({ isCounted, note }) => {
  const warning: Block = { type: "warning", code: "weather_unavailable" };
  const reply = getServerReply({ type: "result", blocks: [warning], is_counted: isCounted }, "en");

  expect(reply.text).toBe(`${warnings.weather_unavailable}\n\n${note}`);
});
