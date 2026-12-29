import type { ChatRequest, Language } from "@/common/types";

import { COORDINATE_DIGITS } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { GetOblastName, Reply, ServerSelection } from "../types";

import { getChartGroup } from "./getChartGroup";
import { sendChatRequest } from "./sendChatRequest";

function getSelectionText(
  selection: ServerSelection,
  language: Language,
  getOblastName: GetOblastName,
) {
  const { replies } = CHAT_TEXTS[language];

  if (selection === null) {
    return replies.nothingSelected;
  }

  if (selection.kind === "oblast") {
    return replies.oblast(getOblastName(selection.code, language));
  }

  const { point_count: pointCount, center } = selection;
  const latitude = center.latitude.toFixed(COORDINATE_DIGITS);
  const longitude = center.longitude.toFixed(COORDINATE_DIGITS);

  return replies.plot(pointCount, `${latitude}, ${longitude}`);
}

export async function getServerReply(
  request: ChatRequest,
  language: Language,
  getOblastName: GetOblastName,
): Promise<Reply> {
  const { replies, warnings } = CHAT_TEXTS[language];

  try {
    const { blocks } = await sendChatRequest(request);
    const selectionBlock = blocks.find((block) => block.type === "selection");

    if (!selectionBlock) {
      return { text: replies.unavailable, isCounted: false };
    }

    const chartBlocks = blocks.filter((block) => block.type === "chart");
    const warningCodes = blocks
      .filter((block) => block.type === "warning")
      .map((block) => block.code);

    const selectionText = getSelectionText(selectionBlock.selection, language, getOblastName);
    const warningTexts = warningCodes.map((code) => warnings[code]);

    return {
      text: [selectionText, ...warningTexts].join("\n\n"),
      chartGroup: getChartGroup(chartBlocks, language),
      isCounted: !warningCodes.includes("weather_unavailable"),
    };
  } catch {
    return { text: replies.unavailable, isCounted: false };
  }
}
