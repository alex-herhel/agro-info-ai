import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { OPEN_KEYS } from "../constants";
import type { OblastOption } from "../types";
import { getNextOptionIndex } from "../utils/listKeys";

type OblastSelectOptions = {
  options: OblastOption[];
  oblastCode: string;
  selectOblast: (code: string) => void;
};

/** Focus stays on the control, only the active option changes. */
export function useOblastSelect({ options, oblastCode, selectOblast }: OblastSelectOptions) {
  const boxRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activeRef = useRef<HTMLLIElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  // The map keeps the focus where it is when it is clicked, so "blur" alone is not enough.
  useEffect(() => {
    function closeFromOutside(event: PointerEvent) {
      if (!boxRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeFromOutside);

    return () => document.removeEventListener("pointerdown", closeFromOutside);
  }, []);

  function openList() {
    setActiveIndex(options.findIndex(({ code }) => code === oblastCode));
    setIsOpen(true);
  }

  function closeList() {
    setIsOpen(false);
  }

  function toggleList() {
    // Safari does not focus a clicked button.
    triggerRef.current?.focus();

    if (isOpen) {
      closeList();
    } else {
      openList();
    }
  }

  function chooseOption(index: number) {
    selectOblast(options[index].code);
    closeList();
  }

  function handleOpenListKey(event: KeyboardEvent) {
    const nextIndex = getNextOptionIndex(event.key, activeIndex, options);

    if (event.key === "Escape") {
      event.preventDefault();
      closeList();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseOption(activeIndex);
    } else if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    if (isOpen) {
      handleOpenListKey(event);
    } else if (OPEN_KEYS.includes(event.key)) {
      event.preventDefault();
      openList();
    }
  }

  return {
    boxRef,
    triggerRef,
    activeRef,
    isOpen,
    activeIndex,
    toggleList,
    closeList,
    setActiveIndex,
    chooseOption,
    handleKeyDown,
  };
}
