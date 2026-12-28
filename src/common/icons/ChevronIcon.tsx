import { CHEVRON_PATH, ICON_VIEW_BOX } from "./constants";

export function ChevronIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox={ICON_VIEW_BOX} aria-hidden="true">
      <path d={CHEVRON_PATH} />
    </svg>
  );
}
