import type { ChatResponse, Language, OblastCode } from "@/common/types";

/** Only the details shown in the chat: the file itself is never read or kept. */
export type Attachment = {
  name: string;
  size: number;
};

export type AttachmentError = "tooMany" | "type" | "size";
export type KeyError = "format" | "loginToken";

export type Message = {
  id: number;
  author: "user" | "assistant";
  text: string;
  attachment?: Attachment | null;
};

export type Reply = {
  text: string;
  isCounted: boolean;
};

/** The selection as the server understood it. */
export type ServerSelection = ChatResponse["blocks"][number]["selection"];

export type GetOblastName = (code: OblastCode, language: Language) => string;
