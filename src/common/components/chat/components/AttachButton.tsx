import { useRef, type ChangeEvent } from "react";

import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";

import { FILE_EXTENSIONS } from "../constants";
import { attachmentAttachStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";

type AttachButtonProps = {
  isDisabled: boolean;
  attachFile: (files: File[]) => void;
};

export function AttachButton({ isDisabled, attachFile }: AttachButtonProps) {
  const texts = useTexts(CHAT_TEXTS).attachment;
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange({ target }: ChangeEvent<HTMLInputElement>) {
    attachFile([...(target.files ?? [])]);
    // Without this the same file cannot be chosen again after it is removed.
    target.value = "";
  }

  return (
    <>
      <button
        className={attachmentAttachStyle}
        type="button"
        disabled={isDisabled}
        aria-label={texts.attach}
        title={texts.attach}
        onClick={() => fileInputRef.current?.click()}
      >
        <Icon name="plus" />
      </button>
      <input
        ref={fileInputRef}
        type="file"
        hidden
        disabled={isDisabled}
        accept={FILE_EXTENSIONS.join(",")}
        onChange={handleFileChange}
      />
    </>
  );
}
