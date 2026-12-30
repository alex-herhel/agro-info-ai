import { useState } from "react";

import { useLanguage } from "@/common/hooks/useLanguage";
import type { Plot } from "@/common/types";

import { CHAT_TEXTS } from "../texts";
import type { Message, Reply, WaitingStage } from "../types";
import { getExampleMessages } from "../utils/getExampleMessages";
import { getLockReason } from "../utils/getLockReason";
import { getServerReply } from "../utils/getServerReply";
import { sendChatRequest } from "../utils/sendChatRequest";

import { useRequestLimit } from "./useRequestLimit";

export function useChat(plot: Plot) {
  const { language } = useLanguage();
  const { requestLimit, updateRequestLimit } = useRequestLimit();
  const [messages, setMessages] = useState<Message[]>([]);
  const [waitingStage, setWaitingStage] = useState<WaitingStage | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [isExampleShown, setIsExampleShown] = useState(false);

  const lockReason = getLockReason(requestLimit);

  function addMessage(message: Omit<Message, "id">) {
    setMessages((current) => [...current, { ...message, id: current.length }]);
  }

  function showExample() {
    getExampleMessages(language).forEach(addMessage);
    setIsExampleShown(true);
  }

  async function requestReply(message: string): Promise<Reply> {
    try {
      const result = await sendChatRequest(
        { message, plot, language },
        { showStage: setWaitingStage, showAnswer: setDraft },
      );

      return getServerReply(result, language);
    } catch {
      return { text: CHAT_TEXTS[language].replies.unavailable };
    }
  }

  /** Returns whether an answer came: without it the question goes back to the input. */
  async function sendMessage(text: string) {
    if (lockReason || waitingStage) {
      return false;
    }

    addMessage({ author: "user", text });
    setWaitingStage("classify");

    const reply = await requestReply(text);

    setWaitingStage(null);
    setDraft(null);
    addMessage({ author: "assistant", ...reply });
    updateRequestLimit();

    return Boolean(reply.answer);
  }

  return {
    messages,
    requestLimit,
    lockReason,
    waitingStage,
    draft,
    isExampleShown,
    showExample,
    sendMessage,
  };
}
