import { FILE_EXTENSIONS, MAX_FILE_BYTES } from "../constants";
import type { AttachmentError } from "../types";

export function hasFiles(dataTransfer: DataTransfer | null) {
  return dataTransfer?.types.includes("Files") ?? false;
}

export function getAttachmentError(files: File[]): AttachmentError | null {
  if (files.length > 1) {
    return "tooMany";
  }

  const [{ name, size }] = files;

  if (!FILE_EXTENSIONS.some((extension) => name.toLowerCase().endsWith(extension))) {
    return "type";
  }

  return size > MAX_FILE_BYTES ? "size" : null;
}
