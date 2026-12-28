import { useLanguage } from "@/common/hooks/useLanguage";
import { Icon } from "@/common/icons/Icon";

import {
  attachmentChipStyle,
  attachmentNameStyle,
  attachmentRemoveStyle,
  attachmentSizeStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { Attachment } from "../types";
import { getFileSize } from "../utils/getFileSize";

type AttachmentChipProps = {
  attachment: Attachment;
  removeAttachment?: () => void;
};

export function AttachmentChip({ attachment, removeAttachment }: AttachmentChipProps) {
  const { language } = useLanguage();
  const { name, size } = attachment;

  return (
    <div className={attachmentChipStyle}>
      <Icon name="file" />
      <span className={attachmentNameStyle} title={name}>
        {name}
      </span>
      <span className={attachmentSizeStyle}>{getFileSize(size, language)}</span>
      {removeAttachment && (
        <button
          className={attachmentRemoveStyle}
          type="button"
          aria-label={`${CHAT_TEXTS[language].attachment.remove} ${name}`}
          onClick={removeAttachment}
        >
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
