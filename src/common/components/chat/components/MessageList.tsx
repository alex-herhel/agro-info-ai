import { useEffect, useRef } from "react";

import { useTexts } from "@/common/hooks/useTexts";

import { authorStyles, messageItemStyle, messageListStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { Message } from "../types";

import { AttachmentChip } from "./AttachmentChip";

type MessageListProps = { messages: Message[]; isWaiting: boolean };

export function MessageList({ messages, isWaiting }: MessageListProps) {
  const texts = useTexts(CHAT_TEXTS);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, isWaiting]);

  return (
    <div ref={listRef} className={messageListStyle} role="log">
      {messages.map(({ id, author, text, attachment }) => (
        <div key={id} className={`${messageItemStyle} ${authorStyles[author]}`}>
          {attachment && <AttachmentChip attachment={attachment} />}
          {text && <p>{text}</p>}
        </div>
      ))}
      {isWaiting && <p className={`${messageItemStyle} ${authorStyles.assistant}`}>{texts.waiting}</p>}
    </div>
  );
}
