import { useEffect, useState, type DragEvent } from "react";

import { hasFiles } from "../utils/attachment";

type FileDropOptions = {
  isDisabled: boolean;
  attachFile: (files: File[]) => void;
};

/** By default the browser opens a file dropped on the page and the app is lost. */
function blockFileDrop(event: globalThis.DragEvent) {
  if (!event.defaultPrevented && event.dataTransfer && hasFiles(event.dataTransfer)) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "none";
  }
}

export function useFileDrop({ isDisabled, attachFile }: FileDropOptions) {
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    window.addEventListener("dragover", blockFileDrop);
    window.addEventListener("drop", blockFileDrop);

    return () => {
      window.removeEventListener("dragover", blockFileDrop);
      window.removeEventListener("drop", blockFileDrop);
    };
  }, []);

  function handleDragOver(event: DragEvent) {
    if (!isDisabled && hasFiles(event.dataTransfer)) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
      setIsDragOver(true);
    }
  }

  function handleDragLeave(event: DragEvent) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragOver(false);
    }
  }

  function handleDrop(event: DragEvent) {
    setIsDragOver(false);

    if (!isDisabled && hasFiles(event.dataTransfer)) {
      event.preventDefault();
      attachFile([...event.dataTransfer.files]);
    }
  }

  return { isDragOver, handleDragOver, handleDragLeave, handleDrop };
}
