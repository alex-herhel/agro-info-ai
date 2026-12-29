import type { ChatRequest, ChatResponse } from "@/common/types";

import { CHAT_API_PATH, CHAT_API_TIMEOUT } from "../constants";
import type { ServerSelection } from "../types";

/** Throws when there is no usable reply. Blocks of unknown types are ignored. */
export async function sendChatRequest(request: ChatRequest): Promise<ServerSelection> {
  const response = await fetch(CHAT_API_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(CHAT_API_TIMEOUT),
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  const { blocks }: ChatResponse = await response.json();
  const selectionBlock = blocks.find(({ type }) => type === "selection");

  if (!selectionBlock) {
    throw new Error("No selection block");
  }

  return selectionBlock.selection;
}
