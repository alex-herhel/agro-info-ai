import type { ChatEvent, ChatRequest } from "@/common/types";

import { CHAT_API_PATH, CHAT_API_TIMEOUT } from "../constants";
import type { ServerResult, WaitingStage } from "../types";

import { getLines } from "./getLines";

type ProgressOptions = {
  showStage: (stage: WaitingStage) => void;
  /** Gets the whole text that has arrived so far. */
  showAnswer: (answer: string) => void;
};

/** Shows the progress while the reply arrives and returns its result. Throws if there is no whole reply. */
export async function sendChatRequest(
  request: ChatRequest,
  { showStage, showAnswer }: ProgressOptions,
): Promise<ServerResult> {
  const response = await fetch(CHAT_API_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(CHAT_API_TIMEOUT),
  });
  let answer = "";

  if (response.ok && response.body) {
    for await (const line of getLines(response.body)) {
      const event: ChatEvent = JSON.parse(line);

      if (event.type === "result") {
        return event;
      }

      if (event.type === "stage") {
        showStage(event.stage);
      } else {
        answer += event.text;
        showAnswer(answer);
      }
    }
  }

  throw new Error("The reply has no result");
}
