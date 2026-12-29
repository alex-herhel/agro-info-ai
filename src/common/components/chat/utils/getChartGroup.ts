import type { Language } from "@/common/types";

import { CLIMATE_DIGITS, MONTH_LABEL_LENGTH, MONTHS_IN_YEAR } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { Chart, ChartBlock, ChartGroup } from "../types";

function getMonthNames(language: Language, month: "short" | "long") {
  const { format } = new Intl.DateTimeFormat(language, { month, timeZone: "UTC" });

  return Array.from({ length: MONTHS_IN_YEAR }, (_, index) => format(Date.UTC(2000, index)));
}

function getNumberText(value: number, language: Language) {
  return value.toLocaleString(language, { maximumFractionDigits: CLIMATE_DIGITS });
}

function getChart({ metric, series }: ChartBlock, language: Language): Chart {
  const texts = CHAT_TEXTS[language].charts;
  const [{ from_year: fromYear, to_year: toYear, monthly, annual }] = series;

  const shortNames = getMonthNames(language, "short");
  const longNames = getMonthNames(language, "long");

  const title = texts.titles[metric];
  const years = texts.years(fromYear, toYear);
  const annualText = texts.annual[metric](getNumberText(annual, language));
  const monthTexts = monthly.map(
    (value, index) => `${longNames[index]}: ${getNumberText(value, language)}`,
  );

  return {
    metric,
    title,
    years,
    annual: annualText,
    description: `${title}. ${years}. ${monthTexts.join("; ")}.`,
    points: monthly.map((value, index) => ({
      month: shortNames[index].slice(0, MONTH_LABEL_LENGTH),
      value,
    })),
  };
}

export function getChartGroup(blocks: ChartBlock[], language: Language): ChartGroup | null {
  if (blocks.length === 0) {
    return null;
  }

  return {
    charts: blocks.map((block) => getChart(block, language)),
    source: CHAT_TEXTS[language].charts.source,
  };
}
