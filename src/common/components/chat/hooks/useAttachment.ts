import { useState } from "react";

import type { Attachment, AttachmentError } from "../types";
import { getAttachmentError } from "../utils/attachment";

/** One file at a time. Its content is never read, uploaded or stored. */
export function useAttachment() {
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [attachmentError, setAttachmentError] = useState<AttachmentError | null>(null);

  function attachFile(files: File[]) {
    if (files.length === 0) {
      return;
    }

    const error = getAttachmentError(files);

    setAttachmentError(error);

    if (!error) {
      setAttachment({ name: files[0].name, size: files[0].size });
    }
  }

  function removeAttachment() {
    setAttachment(null);
    setAttachmentError(null);
  }

  return { attachment, attachmentError, attachFile, removeAttachment };
}
