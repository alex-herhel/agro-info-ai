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
