import { useId, useRef, useState, type FormEvent } from "react";

import { TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";
import { buttonPrimaryStyle } from "@/common/styles";

import { MAX_MESSAGE_LENGTH } from "../constants";
import { useAttachment } from "../hooks/useAttachment";
import { useFileDrop } from "../hooks/useFileDrop";
import {
  composerBoxStyle,
  composerDragOverStyle,
  composerDropHintStyle,
  composerErrorStyle,
  composerFieldStyle,
  composerInputStyle,
  composerRowStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { Attachment } from "../types";

import { AttachButton } from "./AttachButton";
import { AttachmentChip } from "./AttachmentChip";
import { InputHint } from "./InputHint";

type MessageFormProps = {
  isDisabled: boolean;
  isWaiting: boolean;
  sendMessage: (text: string, attachment: Attachment | null) => void;
};

export function MessageForm({ isDisabled, isWaiting, sendMessage }: MessageFormProps) {
  const { form, attachment: attachmentTexts, attachmentErrors } = useTexts(CHAT_TEXTS);
  const descriptionId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const { attachment, attachmentError, attachFile, removeAttachment } = useAttachment();
  const { isDragOver, handleDragOver, handleDragLeave, handleDrop } = useFileDrop({
    isDisabled,
    attachFile: attachAndFocus,
  });

  function attachAndFocus(files: File[]) {
    attachFile(files);
    inputRef.current?.focus();
  }

  function removeAndFocus() {
    removeAttachment();
    inputRef.current?.focus();
  }

  function submitMessage(event: FormEvent) {
    event.preventDefault();

    if (!isDisabled && !isWaiting && (text.trim() || attachment)) {
      sendMessage(text.trim(), attachment);
      setText("");
      removeAndFocus();
    }
  }

  return (
    <form
      className={`${composerBoxStyle} ${isDragOver ? composerDragOverStyle : ""}`}
      data-tour={TOUR_TARGETS.messageForm}
      onSubmit={submitMessage}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {attachment && <AttachmentChip attachment={attachment} removeAttachment={removeAndFocus} />}
      <div className={composerRowStyle}>
        <AttachButton isDisabled={isDisabled} attachFile={attachAndFocus} />
        <div className={composerFieldStyle}>
          <InputHint isVisible={!isDisabled && !text && !attachment} />
          <input
            ref={inputRef}
            className={composerInputStyle}
            aria-label={form.inputLabel}
            aria-describedby={descriptionId}
            autoComplete="off"
            maxLength={MAX_MESSAGE_LENGTH}
            disabled={isDisabled}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <span id={descriptionId} hidden>
            {form.staticHint}
          </span>
        </div>
        <button className={buttonPrimaryStyle} type="submit" disabled={isDisabled || isWaiting}>
          <Icon name="send" />
          {form.send}
        </button>
      </div>
      {attachmentError && (
        <p className={composerErrorStyle} role="alert">
          {attachmentErrors[attachmentError]}
        </p>
      )}
      {isDragOver && <p className={composerDropHintStyle}>{attachmentTexts.drop}</p>}
    </form>
  );
}
