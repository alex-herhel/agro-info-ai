import type { CoordinatesResult, Language } from "@/common/types";
import { getHectaresText } from "@/common/utils/getHectaresText";

import { CHAT_TEXTS } from "../texts";

export function getCoordinatesText(result: CoordinatesResult, language: Language) {
  const { replies } = CHAT_TEXTS[language];

  if (result.status === "area") {
    return replies.area(getHectaresText(result.hectares, language));
  }

  return replies[result.status];
}
