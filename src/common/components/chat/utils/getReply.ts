import type { CoordinatesResult, Language } from "@/common/types";
import { getHectaresText } from "@/common/utils/getHectaresText";

import { CHAT_TEXTS } from "../texts";
import type { Reply } from "../types";

export function getReply(result: CoordinatesResult, language: Language): Reply {
  const { replies } = CHAT_TEXTS[language];

  if (result.status === "area") {
    return { text: replies.area(getHectaresText(result.hectares, language)), isCounted: true };
  }

  return { text: replies[result.status], isCounted: result.status === "markers" };
}
