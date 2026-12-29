import type { ChatRequest, ChatResponse } from "@/common/types";

import { CHAT_API_PATH, CHAT_API_TIMEOUT } from "../constants";

/** Throws when there is no usable reply. */
export async function sendChatRequest(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch(CHAT_API_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(CHAT_API_TIMEOUT),
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return response.json();
}
