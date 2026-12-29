import type { ChatRequest, Language } from "@/common/types";

import { COORDINATE_DIGITS } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { GetOblastName, Reply, ServerSelection } from "../types";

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
  try {
    const selection = await sendChatRequest(request);

    return { text: getSelectionText(selection, language, getOblastName), isCounted: true };
  } catch {
    return { text: CHAT_TEXTS[language].replies.unavailable, isCounted: false };
  }
}
