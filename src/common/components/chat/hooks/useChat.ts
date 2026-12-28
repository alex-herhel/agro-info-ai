import { useState } from "react";

import { useLanguage } from "@/common/hooks/useLanguage";
import type { CoordinatesResult, Point } from "@/common/types";

import { API_KEY_PREFIX, REQUEST_LIMIT } from "../constants";
import { CHAT_TEXTS } from "../texts";
import type { Attachment, Message, Reply } from "../types";
import { getCoordinates } from "../utils/getCoordinates";
import { getReply } from "../utils/getReply";

type ChatOptions = {
  isKeySet: boolean;
  showCoordinates: (points: Point[]) => CoordinatesResult;
};

export function useChat({ isKeySet, showCoordinates }: ChatOptions) {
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

  function createReply(text: string, attachment: Attachment | null): Reply {
    const points = getCoordinates(text);
    const reply = points.length > 0 ? getReply(showCoordinates(points), language) : null;

    if (attachment) {
      return { text: [reply?.text, replies.document].filter(Boolean).join("\n\n"), isCounted: true };
    }

    return reply ?? { text: replies.noCoordinates, isCounted: true };
  }

  function sendMessage(text: string, attachment: Attachment | null) {
    if (isLocked) {
      return;
    }

    if ([text, attachment?.name].some((value) => value?.includes(API_KEY_PREFIX))) {
      addMessages([{ author: "assistant", text: replies.hiddenKey }]);
      return;
    }

    const reply = createReply(text, attachment);

    addMessages([
      { author: "user", text, attachment },
      { author: "assistant", text: reply.text },
    ]);

    if (reply.isCounted && !isKeySet) {
      setRequestCount((count) => count + 1);
    }
  }

  return { messages, requestCount, isLocked, sendMessage };
}
