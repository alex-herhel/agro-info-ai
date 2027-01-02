import { expect, test } from "vitest";

import { MONTHS_IN_YEAR } from "../constants";
import exampleCharts from "../data/example-charts.json";

import { getExampleMessages } from "./getExampleMessages";

test("every chart of the example has the same five years with twelve months", () => {
  for (const { series } of exampleCharts) {
    expect(series.map(({ year }) => year)).toEqual([2021, 2022, 2023, 2024, 2025]);
    expect(series.every(({ monthly }) => monthly.length === MONTHS_IN_YEAR)).toBe(true);
  }
});

test.each(["en", "uk"] as const)("the example is complete in the language %s", (language) => {
  const [question, answer] = getExampleMessages(language);
  const charts = answer.chartGroup?.charts ?? [];

  expect(question.text).toBeTruthy();
  expect(answer.answer?.text).toBeTruthy();
  expect(answer.answer?.note).toContain("2021");
  expect(charts).toHaveLength(exampleCharts.length);
  expect(charts.every(({ title }) => title)).toBe(true);
});

test("the example is translated", () => {
  const [englishQuestion, englishAnswer] = getExampleMessages("en");
  const [ukrainianQuestion, ukrainianAnswer] = getExampleMessages("uk");

  expect(englishQuestion.text).not.toBe(ukrainianQuestion.text);
  expect(englishAnswer.answer?.text).not.toBe(ukrainianAnswer.answer?.text);
});
