import { useRef, type RefObject } from "react";

import { useMessageScroll } from "../hooks/useMessageScroll";
import { useSlowWeather } from "../hooks/useSlowWeather";
import { authorStyles, messageItemStyle, messageListStyle, messagePlaceStyles } from "../styles";
import type { Message, WaitingStage } from "../types";

import { DraftMessage } from "./DraftMessage";
import { MessageItem } from "./MessageItem";
import { WaitingIndicator } from "./WaitingIndicator";

type MessageListProps = {
  messages: Message[];
  waitingStage: WaitingStage | null;
  draft: string | null;
  scrollAreaRef: RefObject<HTMLDivElement | null>;
};

export function MessageList({ messages, waitingStage, draft, scrollAreaRef }: MessageListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const isWeatherSlow = useSlowWeather(waitingStage);

  useMessageScroll({
    listRef,
    scrollAreaRef,
    messages,
    isWaiting: waitingStage !== null,
    isWeatherSlow,
    draft,
  });

  return (
    <div ref={listRef} className={messageListStyle} role="log">
      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}
      {draft && <DraftMessage draft={draft} />}
      {waitingStage && !draft && (
        <div
          className={`${messageItemStyle} ${messagePlaceStyles.assistant} ${authorStyles.assistant}`}
        >
          <WaitingIndicator waitingStage={waitingStage} isWeatherSlow={isWeatherSlow} />
        </div>
      )}
    </div>
  );
}
