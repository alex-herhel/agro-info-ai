import { authorStyles, messageItemStyle, messagePlaceStyles } from "../styles";
import type { Draft } from "../types";

/** Hidden from screen readers: they get the whole reply once, when it is ready. */
export function DraftMessage({ draft }: { draft: Draft }) {
  return (
    <div
      className={`${messageItemStyle} ${messagePlaceStyles.assistant} ${authorStyles.assistant}`}
      aria-hidden="true"
    >
      {draft.text && <p>{draft.text}</p>}
      <p>{draft.answer}</p>
    </div>
  );
}
