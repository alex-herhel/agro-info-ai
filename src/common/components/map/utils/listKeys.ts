import type { OblastOption } from "../types";

/** Typing a letter jumps to the next oblast that starts with it, as in a native list. */
function getIndexByLetter(letter: string, activeIndex: number, options: OblastOption[]) {
  const startsWithLetter = ({ name }: OblastOption) => name.toLowerCase().startsWith(letter.toLowerCase());
  const nextIndex = options.findIndex((option, index) => index > activeIndex && startsWithLetter(option));
  const index = nextIndex === -1 ? options.findIndex(startsWithLetter) : nextIndex;

  return index === -1 ? null : index;
}

/** Returns null for the keys that do not move the active option. */
export function getNextOptionIndex(key: string, activeIndex: number, options: OblastOption[]) {
  const lastIndex = options.length - 1;

  switch (key) {
    case "ArrowDown":
      return Math.min(activeIndex + 1, lastIndex);
    case "ArrowUp":
      return Math.max(activeIndex - 1, 0);
    case "Home":
      return 0;
    case "End":
      return lastIndex;
    default:
      return key.length === 1 ? getIndexByLetter(key, activeIndex, options) : null;
  }
}
