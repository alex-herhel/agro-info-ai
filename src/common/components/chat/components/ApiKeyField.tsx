import { useId, useRef } from "react";

import { TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";
import { buttonSecondaryStyle } from "@/common/styles";

import { API_KEY_PLACEHOLDER } from "../constants";
import {
  keyContainerStyle,
  keyErrorStyle,
  keyInputStyle,
  keyIsSetStyle,
  keyRowStyle,
  keySafetyStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { KeyError } from "../types";

type ApiKeyFieldProps = {
  isKeySet: boolean;
  keyError: KeyError | null;
  saveKey: (value: string) => void;
  forgetKey: () => void;
};

export function ApiKeyField({ isKeySet, keyError, saveKey, forgetKey }: ApiKeyFieldProps) {
  const { key, keyErrors } = useTexts(CHAT_TEXTS);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  // The input is uncontrolled, so React never copies the key into the page markup.
  function submitKey() {
    if (inputRef.current) {
      saveKey(inputRef.current.value);
      inputRef.current.value = "";
    }
  }

  return (
    <div className={keyContainerStyle} data-tour={TOUR_TARGETS.apiKey}>
      {isKeySet ? (
        <div className={keyRowStyle}>
          <p className={keyIsSetStyle}>{key.isSet}</p>
          <button className={buttonSecondaryStyle} type="button" onClick={forgetKey}>
            <Icon name="trash" />
            {key.forget}
          </button>
        </div>
      ) : (
        <>
          <label htmlFor={inputId}>{key.label}</label>
          <div className={keyRowStyle}>
            <input
              ref={inputRef}
              id={inputId}
              className={keyInputStyle}
              type="password"
              autoComplete="off"
              spellCheck={false}
              placeholder={API_KEY_PLACEHOLDER}
              data-1p-ignore
              data-lpignore="true"
            />
            <button className={buttonSecondaryStyle} type="button" onClick={submitKey}>
              <Icon name="key" />
              {key.save}
            </button>
          </div>
        </>
      )}
      {keyError && <p className={keyErrorStyle}>{keyErrors[keyError]}</p>}
      <p className={keySafetyStyle}>{key.safety}</p>
    </div>
  );
}
