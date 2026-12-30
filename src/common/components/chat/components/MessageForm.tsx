import { useId, useRef, useState, type FormEvent } from "react";

import { TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";
import { buttonPrimaryStyle } from "@/common/styles";

import { MAX_MESSAGE_LENGTH } from "../constants";
import { composerBoxStyle, composerFieldStyle, composerInputStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";

import { InputHint } from "./InputHint";

type MessageFormProps = {
  isDisabled: boolean;
  isWaiting: boolean;
  /** Returns whether an answer came. */
  sendMessage: (text: string) => Promise<boolean>;
};

export function MessageForm({ isDisabled, isWaiting, sendMessage }: MessageFormProps) {
  const { form } = useTexts(CHAT_TEXTS);
  const descriptionId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");

  async function submitMessage(event: FormEvent) {
    event.preventDefault();

    const question = text.trim();

    if (isDisabled || isWaiting || !question) {
      return;
    }

    setText("");
    inputRef.current?.focus();

    const hasAnswer = await sendMessage(question);

    // The visitor may have started another question meanwhile.
    if (!hasAnswer) {
      setText((newText) => newText || question);
    }
  }

  return (
    <form
      className={composerBoxStyle}
      data-tour={TOUR_TARGETS.messageForm}
      onSubmit={submitMessage}
    >
      <div className={composerFieldStyle}>
        <InputHint isVisible={!isDisabled && !text} />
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
    </form>
  );
}
