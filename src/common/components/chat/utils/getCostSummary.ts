import type { Language } from "@/common/types";

import { COST_DIGITS } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { CostBlock, CostSummary } from "../types";

function getPrice(usd: number, language: Language) {
  const price = usd.toLocaleString(language, {
    minimumFractionDigits: COST_DIGITS,
    maximumFractionDigits: COST_DIGITS,
  });

  return `$${price}`;
}

export function getCostSummary(block: CostBlock, language: Language): CostSummary {
  const texts = CHAT_TEXTS[language].cost;

  return {
    title: texts.title,
    steps: block.steps.map((step) => ({
      name: texts.steps[step.name],
      details: texts.details(step.model, step.input_tokens, step.output_tokens),
      price: getPrice(step.usd, language),
    })),
    totalLabel: texts.total,
    total: getPrice(block.total_usd, language),
    note: texts.note,
  };
}
