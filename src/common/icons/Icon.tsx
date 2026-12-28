import { iconStyle } from "../styles";

import { ICON_PATHS, ICON_VIEW_BOX } from "./constants";

export function Icon({ name }: { name: keyof typeof ICON_PATHS }) {
  return (
    <svg className={iconStyle} viewBox={ICON_VIEW_BOX} aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
