import type { Link } from "@/common/types";

import { aboutLinkStyle } from "../styles";

export function AboutLink({ name, url }: Link) {
  return (
    <a className={aboutLinkStyle} href={url} target="_blank" rel="noreferrer">
      {name}
    </a>
  );
}
