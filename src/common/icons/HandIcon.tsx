import { HAND_PATH, HAND_VIEW_BOX } from "./constants";

export function HandIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox={HAND_VIEW_BOX}>
      <path d={HAND_PATH} />
    </svg>
  );
}
