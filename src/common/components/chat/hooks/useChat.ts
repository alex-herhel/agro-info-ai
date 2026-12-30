import { useState } from "react";

import { useLanguage } from "@/common/hooks/useLanguage";
import type { Plot } from "@/common/types";

import { CHAT_TEXTS } from "../texts";
import type { Message, Reply, WaitingStage } from "../types";
import { getServerReply } from "../utils/getServerReply";
import { sendChatRequest } from "../utils/sendChatRequest";

import { useRequestLimit } from "./useRequestLimit";

export function useChat(plot: Plot) {
  const { language } = useLanguage();
  const { requestLimit, updateRequestLimit } = useRequestLimit();
  const [messages, setMessages] = useState<Message[]>([]);
  const [waitingStage, setWaitingStage] = useState<WaitingStage | null>(null);
  const [draft, setDraft] = useState<string | null>(null);

  const isLocked = requestLimit?.left === 0;

  function addMessage(message: Omit<Message, "id">) {
    setMessages((current) => [...current, { ...message, id: current.length }]);
  }

  async function requestReply(message: string): Promise<Reply> {
    try {
      const blocks = await sendChatRequest(
        { message, plot, language },
        { showStage: setWaitingStage, showAnswer: setDraft },
      );

      return getServerReply(blocks, language);
    } catch {
      return { text: CHAT_TEXTS[language].replies.unavailable };
    }
  }

  async function sendMessage(text: string) {
    if (isLocked || waitingStage) {
      return;
    }

    addMessage({ author: "user", text });
    setWaitingStage("classify");

    const reply = await requestReply(text);

    setWaitingStage(null);
    setDraft(null);
    addMessage({ author: "assistant", ...reply });
    updateRequestLimit();
  }

  return { messages, requestLimit, isLocked, waitingStage, draft, sendMessage };
}
