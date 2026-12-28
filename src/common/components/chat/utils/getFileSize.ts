import type { Language } from "@/common/types";

import { BYTES_IN_KILOBYTE, BYTES_IN_MEGABYTE } from "../constants";
import { CHAT_TEXTS } from "../texts";

export function getFileSize(bytes: number, language: Language) {
  const { kilobytes, megabytes } = CHAT_TEXTS[language].attachment;

  if (bytes < BYTES_IN_MEGABYTE) {
    return `${Math.ceil(bytes / BYTES_IN_KILOBYTE)} ${kilobytes}`;
  }

  const size = (bytes / BYTES_IN_MEGABYTE).toLocaleString(language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return `${size} ${megabytes}`;
}
