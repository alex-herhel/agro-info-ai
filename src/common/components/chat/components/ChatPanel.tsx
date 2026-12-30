import { useRef } from "react";

import { useEscapeKey } from "@/common/hooks/useEscapeKey";
import { useTexts } from "@/common/hooks/useTexts";
import type { CoordinatesResult, Plot, Point } from "@/common/types";

import { useChat } from "../hooks/useChat";
import {
  chatDockedStyle,
  chatExpandedStyle,
  chatHeaderStyle,
  chatLockedStyle,
  chatPanelStyle,
  chatScrollAreaStyle,
  chatSlotStyle,
  chatTitleStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";

import { DemoNotice } from "./DemoNotice";
import { ExpandButton } from "./ExpandButton";
import { MessageForm } from "./MessageForm";
import { MessageList } from "./MessageList";

type ChatPanelProps = {
  isMapReady: boolean;
  plot: Plot;
  showCoordinates: (points: Point[]) => CoordinatesResult;
  isExpanded: boolean;
  toggleExpanded: () => void;
};

export function ChatPanel({
  isMapReady,
  plot,
  showCoordinates,
  isExpanded,
  toggleExpanded,
}: ChatPanelProps) {
  const texts = useTexts(CHAT_TEXTS);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { messages, requestLimit, isLocked, waitingStage, draft, sendMessage } = useChat({
    plot,
    showCoordinates,
  });

  useEscapeKey(() => {
    if (isExpanded) {
      toggleExpanded();
    }
  });

  return (
    // The aside keeps its place in the page, so the map does not change its size under a full page chat.
    <aside className={chatSlotStyle} aria-label={texts.title}>
      <div
        className={`${chatPanelStyle} ${isExpanded ? chatExpandedStyle : chatDockedStyle}`}
        data-expanded={isExpanded || undefined}
      >
        <div className={chatHeaderStyle}>
          <h2 className={chatTitleStyle}>{texts.title}</h2>
          <ExpandButton isExpanded={isExpanded} toggleExpanded={toggleExpanded} />
        </div>
        <div ref={scrollAreaRef} className={chatScrollAreaStyle}>
          <DemoNotice requestLimit={requestLimit} />
          <MessageList
            messages={messages}
            waitingStage={waitingStage}
            draft={draft}
            scrollAreaRef={scrollAreaRef}
          />
        </div>
        {isLocked && <p className={chatLockedStyle}>{texts.locked}</p>}
        <MessageForm
          isDisabled={!isMapReady || isLocked}
          isWaiting={waitingStage !== null}
          sendMessage={sendMessage}
        />
      </div>
    </aside>
  );
}
