import type { Language } from "@/common/types";

import exampleCharts from "../data/example-charts.json";
import { CHAT_TEXTS } from "../texts";
import type { ChartBlock, Message } from "../types";

import { getChartGroup } from "./getChartGroup";

/** The prepared example. It is a part of the app: nothing is requested from the server. */
export function getExampleMessages(language: Language): Omit<Message, "id">[] {
  const { example } = CHAT_TEXTS[language];

  return [
    { author: "user", label: example.questionLabel, text: example.question },
    {
      author: "assistant",
      label: example.answerLabel,
      text: "",
      answer: { text: example.answer, note: example.note },
      chartGroup: getChartGroup(exampleCharts as ChartBlock[], language),
    },
  ];
}
