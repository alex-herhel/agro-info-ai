import type { CoordinatesResult, Language, MapSelection } from "@/common/types";

/** Only the details shown in the chat: the file itself is never read or kept. */
export type Attachment = {
  name: string;
  size: number;
};

export type AttachmentError = "tooMany" | "type" | "size";
export type KeyError = "format" | "loginToken";

/** The map selection as it was when the message was sent, in the language of that moment. */
export type SentSelection = MapSelection & { language: Language };

export type Message = {
  id: number;
  author: "user" | "assistant";
  text: string;
  attachment?: Attachment | null;
  selection?: SentSelection;
};

/** The result is null when the message has no coordinates. */
export type ReplyRequest = {
  result: CoordinatesResult | null;
  selection: SentSelection;
  attachment: Attachment | null;
};

export type Reply = {
  text: string;
  isCounted: boolean;
};
