import { useState } from "react";

import { useLanguage } from "@/common/hooks/useLanguage";
import type { ChatRequest, CoordinatesResult, Plot, Point } from "@/common/types";

import { CHAT_TEXTS } from "../texts";
import type { Draft, Message, Reply, WaitingStage } from "../types";
import { getCoordinates } from "../utils/getCoordinates";
import { getCoordinatesText } from "../utils/getCoordinatesText";
import { getServerReply } from "../utils/getServerReply";
import { sendChatRequest } from "../utils/sendChatRequest";

import { useRequestLimit } from "./useRequestLimit";

type ChatOptions = {
  plot: Plot;
  showCoordinates: (points: Point[]) => CoordinatesResult;
};

export function useChat({ plot, showCoordinates }: ChatOptions) {
  const { language } = useLanguage();
  const { requestLimit, updateRequestLimit } = useRequestLimit();
  const [messages, setMessages] = useState<Message[]>([]);
  const [waitingStage, setWaitingStage] = useState<WaitingStage | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  const isLocked = requestLimit?.left === 0;

  function addMessage(message: Omit<Message, "id">) {
    setMessages((current) => [...current, { ...message, id: current.length }]);
  }

  async function requestReply(request: ChatRequest, coordinatesText: string): Promise<Reply> {
    try {
      const blocks = await sendChatRequest(request, {
        showStage: setWaitingStage,
        showAnswer: (answer) => setDraft({ text: coordinatesText, answer }),
      });

      return getServerReply(blocks, language);
    } catch {
      return { text: CHAT_TEXTS[language].replies.unavailable };
    }
  }

  async function createReply(message: string): Promise<Reply> {
    const points = getCoordinates(message);

    if (points.length === 0) {
      return requestReply({ message, plot, language }, "");
    }

    const coordinatesResult = showCoordinates(points);
    const coordinatesText = getCoordinatesText(coordinatesResult, language);

    // The points are not a plot, so there is nothing to ask the server about.
    if (coordinatesResult.status !== "area") {
      return { text: coordinatesText };
    }

    const reply = await requestReply({ message, plot: points, language }, coordinatesText);

    return { ...reply, text: [coordinatesText, reply.text].filter(Boolean).join("\n\n") };
  }

  async function sendMessage(text: string) {
    if (isLocked || waitingStage) {
      return;
    }

    addMessage({ author: "user", text });
    setWaitingStage("classify");

    const reply = await createReply(text);

    setWaitingStage(null);
    setDraft(null);
    addMessage({ author: "assistant", ...reply });
    updateRequestLimit();
  }

  return { messages, requestLimit, isLocked, waitingStage, draft, sendMessage };
}
