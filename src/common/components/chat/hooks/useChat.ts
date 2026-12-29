import { useState } from "react";

import { useLanguage } from "@/common/hooks/useLanguage";
import type { CoordinatesResult, MapSelection, Point } from "@/common/types";

import { API_KEY_PREFIX, REQUEST_LIMIT } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { Attachment, Message, SentSelection } from "../types";
import { getCoordinates } from "../utils/getCoordinates";
import { getReply } from "../utils/getReply";
import { getSentSelection } from "../utils/getSentSelection";

type ChatOptions = {
  isKeySet: boolean;
  selection: MapSelection;
  showCoordinates: (points: Point[]) => CoordinatesResult;
};

export function useChat({ isKeySet, selection, showCoordinates }: ChatOptions) {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [requestCount, setRequestCount] = useState(0);

  const { replies } = CHAT_TEXTS[language];
  const isLocked = !isKeySet && requestCount >= REQUEST_LIMIT;

  function addMessages(newMessages: Omit<Message, "id">[]) {
    setMessages((current) => [
      ...current,
      ...newMessages.map((message, index) => ({ ...message, id: current.length + index })),
    ]);
  }

  function sendMessage(text: string, attachment: Attachment | null) {
    if (isLocked) {
      return;
    }

    if ([text, attachment?.name].some((value) => value?.includes(API_KEY_PREFIX))) {
      addMessages([{ author: "assistant", text: replies.hiddenKey }]);
      return;
    }

    const points = getCoordinates(text);
    const result = points.length > 0 ? showCoordinates(points) : null;
    const sentSelection: SentSelection = { ...getSentSelection(selection, result), language };
    const reply = getReply({ result, selection: sentSelection, attachment });

    addMessages([
      { author: "user", text, attachment, selection: sentSelection },
      { author: "assistant", text: reply.text },
    ]);

    if (reply.isCounted && !isKeySet) {
      setRequestCount((count) => count + 1);
    }
  }

  return { messages, requestCount, isLocked, sendMessage };
}
