import { useRef } from "react";

import { useEscapeKey } from "@/common/hooks/useEscapeKey";
import { useTexts } from "@/common/hooks/useTexts";
import type { Plot } from "@/common/types";

import { useChat } from "../hooks/useChat";
import {
  chatDockedStyle,
  chatExpandedStyle,
  chatHeaderStyle,
  chatPanelStyle,
  chatScrollAreaStyle,
  chatSlotStyle,
  chatTitleStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";

import { DemoNotice } from "./DemoNotice";
import { ExampleButton } from "./ExampleButton";
import { ExpandButton } from "./ExpandButton";
import { LockedNotice } from "./LockedNotice";
import { MessageForm } from "./MessageForm";
import { MessageList } from "./MessageList";

type ChatPanelProps = {
  isMapReady: boolean;
  plot: Plot;
  isExpanded: boolean;
  toggleExpanded: () => void;
};

export function ChatPanel({ isMapReady, plot, isExpanded, toggleExpanded }: ChatPanelProps) {
  const texts = useTexts(CHAT_TEXTS);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    requestLimit,
    lockReason,
    waitingStage,
    draft,
    isExampleShown,
    showExample,
    sendMessage,
  } = useChat(plot);
  const isWaiting = waitingStage !== null;
  const exampleButton = !isExampleShown && (
    <ExampleButton isDisabled={isWaiting} showExample={showExample} />
  );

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
          <DemoNotice requestLimit={requestLimit}>{!lockReason && exampleButton}</DemoNotice>
          <MessageList
            messages={messages}
            waitingStage={waitingStage}
            draft={draft}
            scrollAreaRef={scrollAreaRef}
          />
        </div>
        {lockReason && <LockedNotice lockReason={lockReason}>{exampleButton}</LockedNotice>}
        <MessageForm
          isDisabled={!isMapReady || lockReason !== null}
          isWaiting={isWaiting}
          sendMessage={sendMessage}
        />
      </div>
    </aside>
  );
}
