import type { CoordinatesResult, Language } from "@/common/types";
import { getHectaresText } from "@/common/utils/getHectaresText";

import { CHAT_TEXTS } from "../texts";
import type { Reply, ReplyRequest, SentSelection } from "../types";

function getCoordinatesReply(result: CoordinatesResult, language: Language): Reply {
  const { replies } = CHAT_TEXTS[language];

  if (result.status === "area") {
    return { text: replies.area(getHectaresText(result.hectares, language)), isCounted: true };
  }

  return { text: replies[result.status], isCounted: result.status === "markers" };
}

function getPlotText({ plot, hectares, language }: SentSelection) {
  const { replies } = CHAT_TEXTS[language];

  if (!plot) {
    return null;
  }

  return hectares === null
    ? replies.receivedMarkers(plot.points.length)
    : replies.receivedArea(getHectaresText(hectares, language));
}

function getSelectionReply(selection: SentSelection, hasAttachment: boolean): Reply {
  const { plot, oblast, language } = selection;
  const { replies } = CHAT_TEXTS[language];
  const received = [getPlotText(selection), oblast && replies.receivedOblast(oblast.name)].filter(Boolean);

  if (hasAttachment && received.length === 0) {
    return { text: "", isCounted: true };
  }

  const ending = plot || hasAttachment ? replies.noAnalysis : replies.noCoordinates;

  return { text: [...received, ending].join(" "), isCounted: true };
}

export function getReply({ result, selection, attachment }: ReplyRequest): Reply {
  const { language } = selection;
  const reply = result
    ? getCoordinatesReply(result, language)
    : getSelectionReply(selection, attachment !== null);

  if (attachment) {
    const texts = [reply.text, CHAT_TEXTS[language].replies.document];

    return { text: texts.filter(Boolean).join("\n\n"), isCounted: true };
  }

  return reply;
}
