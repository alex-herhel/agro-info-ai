import { useEffect, useRef } from "react";

import { authorStyles, messageItemStyle, messageListStyle } from "../styles";
import type { Message } from "../types";

import { AttachmentChip } from "./AttachmentChip";

export function MessageList({ messages }: { messages: Message[] }) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  return (
    <div ref={listRef} className={messageListStyle} role="log">
      {messages.map(({ id, author, text, attachment }) => (
        <div key={id} className={`${messageItemStyle} ${authorStyles[author]}`}>
          {attachment && <AttachmentChip attachment={attachment} />}
          {text && <p>{text}</p>}
        </div>
      ))}
    </div>
  );
}
