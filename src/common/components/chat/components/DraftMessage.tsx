import { authorStyles, messageItemStyle, messagePlaceStyles } from "../styles";

/** Hidden from screen readers: they get the whole reply once, when it is ready. */
export function DraftMessage({ draft }: { draft: string }) {
  return (
    <div
      className={`${messageItemStyle} ${messagePlaceStyles.assistant} ${authorStyles.assistant}`}
      aria-hidden="true"
    >
      <p>{draft}</p>
    </div>
  );
}
