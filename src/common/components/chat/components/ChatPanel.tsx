import { useTexts } from "@/common/hooks/useTexts";
import type { CoordinatesResult, Point, Selection } from "@/common/types";

import { useApiKey } from "../hooks/useApiKey";
import { useChat } from "../hooks/useChat";
import { chatLockedStyle, chatPanelStyle, chatTitleStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { GetOblastName } from "../types";

import { ApiKeyField } from "./ApiKeyField";
import { DemoNotice } from "./DemoNotice";
import { MessageForm } from "./MessageForm";
import { MessageList } from "./MessageList";

type ChatPanelProps = {
  isMapReady: boolean;
  selection: Selection;
  showCoordinates: (points: Point[]) => CoordinatesResult;
  getOblastName: GetOblastName;
};

export function ChatPanel({
  isMapReady,
  selection,
  showCoordinates,
  getOblastName,
}: ChatPanelProps) {
  const texts = useTexts(CHAT_TEXTS);
  const { isKeySet, keyError, saveKey, forgetKey } = useApiKey();
  const { messages, requestCount, isLocked, isWaiting, sendMessage } = useChat({
    isKeySet,
    selection,
    showCoordinates,
    getOblastName,
  });

  return (
    <aside className={chatPanelStyle} aria-label={texts.title}>
      <h2 className={chatTitleStyle}>{texts.title}</h2>
      <DemoNotice requestCount={requestCount} isKeySet={isKeySet} />
      <ApiKeyField isKeySet={isKeySet} keyError={keyError} saveKey={saveKey} forgetKey={forgetKey} />
      <MessageList messages={messages} isWaiting={isWaiting} />
      {isLocked && <p className={chatLockedStyle}>{texts.locked}</p>}
      <MessageForm
        isDisabled={!isMapReady || isLocked}
        isWaiting={isWaiting}
        sendMessage={sendMessage}
      />
    </aside>
  );
}
