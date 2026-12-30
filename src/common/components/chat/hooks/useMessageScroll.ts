import { useEffect, useRef, type RefObject } from "react";

import { SCROLL_TOLERANCE } from "../constants";
import type { Message } from "../types";

type MessageScrollOptions = {
  listRef: RefObject<HTMLDivElement | null>;
  scrollAreaRef: RefObject<HTMLDivElement | null>;
  messages: Message[];
  isWaiting: boolean;
  /** One more line under the waiting indicator. */
  isWeatherSlow: boolean;
  draft: string | null;
};

/**
 * A new message opens at its first line. While an answer grows, its first line moves up to the top
 * and stays there. If the visitor scrolls meanwhile, the app leaves the view alone.
 */
export function useMessageScroll({
  listRef,
  scrollAreaRef,
  messages,
  isWaiting,
  isWeatherSlow,
  draft,
}: MessageScrollOptions) {
  /** Where the app left the view of a growing answer. */
  const draftScrollTopRef = useRef<number | null>(null);

  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    const lastChild = listRef.current?.lastElementChild as HTMLElement | null | undefined;

    if (!scrollArea || !lastChild) {
      return;
    }

    const draftScrollTop = draftScrollTopRef.current ?? scrollArea.scrollTop;
    const hasVisitorScrolled = Math.abs(scrollArea.scrollTop - draftScrollTop) > SCROLL_TOLERANCE;

    // Only the chat moves: `scrollIntoView` could move the page.
    if (!hasVisitorScrolled) {
      scrollArea.scrollTo({ top: lastChild.offsetTop });
      draftScrollTopRef.current = scrollArea.scrollTop;
    }

    if (!draft) {
      draftScrollTopRef.current = null;
    }
  }, [listRef, scrollAreaRef, messages, isWaiting, isWeatherSlow, draft]);
}
