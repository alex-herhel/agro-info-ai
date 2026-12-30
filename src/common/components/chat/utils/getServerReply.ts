import type { Language } from "@/common/types";

import { CHAT_TEXTS } from "../texts";
import type { Answer, Reply, ServerResult, TextBlock } from "../types";

import { getChartGroup } from "./getChartGroup";
import { getCostSummary } from "./getCostSummary";

/** The note says which weather was assessed. A reply without charts assesses none. */
function getAnswer(block: TextBlock, hasCharts: boolean, language: Language): Answer {
  const { answerNote } = CHAT_TEXTS[language];
  const note = hasCharts ? answerNote(block.from_year, block.to_year) : undefined;

  return { text: block.text, note };
}

/** A reply without an answer says whether the request was counted. */
export function getServerReply({ blocks, is_counted }: ServerResult, language: Language): Reply {
  const { warnings, replies } = CHAT_TEXTS[language];
  const answerBlock = blocks.find((block) => block.type === "text");
  const costBlock = blocks.find((block) => block.type === "cost");
  const chartBlocks = blocks.filter((block) => block.type === "chart");
  const warningTexts = blocks
    .filter((block) => block.type === "warning")
    .map((block) => warnings[block.code]);

  if (!answerBlock) {
    warningTexts.push(is_counted ? replies.counted : replies.notCounted);
  }

  return {
    text: warningTexts.join("\n\n"),
    answer: answerBlock && getAnswer(answerBlock, chartBlocks.length > 0, language),
    chartGroup: getChartGroup(chartBlocks, language),
    costSummary: costBlock && getCostSummary(costBlock, language),
  };
}
