import type { Language } from "@/common/types";

import { CLIMATE_DIGITS, MONTH_LABEL_LENGTH, MONTHS_IN_YEAR } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { Chart, ChartBlock, ChartGroup, ChartYear } from "../types";

function getMonthNames(language: Language, month: "short" | "long") {
  const { format } = new Intl.DateTimeFormat(language, { month, timeZone: "UTC" });

  return Array.from({ length: MONTHS_IN_YEAR }, (_, index) => format(Date.UTC(2000, index)));
}

function getNumberText(value: number, language: Language) {
  return value.toLocaleString(language, { maximumFractionDigits: CLIMATE_DIGITS });
}

function getAverage(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function getChartYear(
  { metric, series }: ChartBlock,
  { year, monthly, annual }: ChartBlock["series"][number],
  language: Language,
): ChartYear {
  const texts = CHAT_TEXTS[language].charts;
  const shortNames = getMonthNames(language, "short");
  const longNames = getMonthNames(language, "long");

  const annualValue = `${getNumberText(annual, language)} ${texts.units[metric]}`;
  const monthTexts = monthly.map(
    (value, index) => `${longNames[index]} ${getNumberText(value, language)}`,
  );

  return {
    year,
    annualText: `${year}: ${annualValue}`,
    description: `${texts.titles[metric]}, ${year}. ${texts.annual[metric]} ${annualValue}. ${monthTexts.join("; ")}.`,
    points: monthly.map((value, index) => ({
      month: shortNames[index].slice(0, MONTH_LABEL_LENGTH),
      value,
      average: getAverage(series.map((values) => values.monthly[index])),
    })),
  };
}

function getChart(block: ChartBlock, language: Language): Chart {
  const texts = CHAT_TEXTS[language].charts;
  const { metric, series } = block;
  const title = texts.titles[metric];

  return {
    metric,
    title,
    yearLabel: texts.yearLabel(title),
    averageLabel: texts.average(series[0].year, series[series.length - 1].year),
    years: series.map((values) => getChartYear(block, values, language)),
  };
}

export function getChartGroup(blocks: ChartBlock[], language: Language): ChartGroup | null {
  if (blocks.length === 0) {
    return null;
  }

  return {
    charts: blocks.map((block) => getChart(block, language)),
    sourceLabel: CHAT_TEXTS[language].charts.sourceLabel,
    source: CHAT_TEXTS[language].charts.source,
  };
}
