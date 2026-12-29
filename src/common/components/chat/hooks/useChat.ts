import { useState } from "react";

import { useLanguage } from "@/common/hooks/useLanguage";
import type { CoordinatesResult, Point, Selection } from "@/common/types";

import { API_KEY_PREFIX, REQUEST_LIMIT } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { Attachment, GetOblastName, Message, Reply } from "../types";
import { getCoordinates } from "../utils/getCoordinates";
import { getReply } from "../utils/getReply";
import { getServerReply } from "../utils/getServerReply";

type ChatOptions = {
  isKeySet: boolean;
  selection: Selection;
  showCoordinates: (points: Point[]) => CoordinatesResult;
  getOblastName: GetOblastName;
};

export function useChat({ isKeySet, selection, showCoordinates, getOblastName }: ChatOptions) {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [requestCount, setRequestCount] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);

  const { replies } = CHAT_TEXTS[language];
  const isLocked = !isKeySet && requestCount >= REQUEST_LIMIT;

  function addMessage(message: Omit<Message, "id">) {
    setMessages((current) => [...current, { ...message, id: current.length }]);
  }

  async function requestReply(message: string, messageSelection: Selection) {
    setIsWaiting(true);
    const reply = await getServerReply(
      { message, selection: messageSelection },
      language,
      getOblastName,
    );
    setIsWaiting(false);

    return reply;
  }

  async function createReply(text: string, attachment: Attachment | null): Promise<Reply> {
    const points = getCoordinates(text);
    const coordinatesResult = points.length > 0 ? showCoordinates(points) : null;
    const coordinatesReply = coordinatesResult && getReply(coordinatesResult, language);

    const isTypedPlot = coordinatesResult?.status === "area";
    const isForServer = text !== "" && (isTypedPlot || !coordinatesResult);
    const messageSelection: Selection = isTypedPlot ? { kind: "plot", points } : selection;
    const serverReply = isForServer ? await requestReply(text, messageSelection) : null;

    const replyTexts = [
      coordinatesReply?.text,
      serverReply?.text,
      serverReply?.isCounted && !coordinatesReply && replies.noAnalysis,
      attachment && replies.document,
    ];
    const isLocalReplyCounted = attachment !== null || Boolean(coordinatesReply?.isCounted);

    return {
      text: replyTexts.filter(Boolean).join("\n\n"),
      chartGroup: serverReply?.chartGroup,
      isCounted: serverReply?.isCounted ?? isLocalReplyCounted,
    };
  }

  async function sendMessage(text: string, attachment: Attachment | null) {
    if (isLocked || isWaiting) {
      return;
    }

    if ([text, attachment?.name].some((value) => value?.includes(API_KEY_PREFIX))) {
      addMessage({ author: "assistant", text: replies.hiddenKey });
      return;
    }

    addMessage({ author: "user", text, attachment });

    const reply = await createReply(text, attachment);

    addMessage({ author: "assistant", text: reply.text, chartGroup: reply.chartGroup });

    if (reply.isCounted && !isKeySet) {
      setRequestCount((count) => count + 1);
    }
  }

  return { messages, requestCount, isLocked, isWaiting, sendMessage };
}
