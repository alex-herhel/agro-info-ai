import type { Link } from "@/common/types";

import { footerLinkStyle } from "../styles";

/** Opens a new tab, so the plot and the chat on the page are not lost. */
export function FooterLink({ name, url }: Link) {
  return (
    <a className={footerLinkStyle} href={url} target="_blank" rel="noreferrer">
      {name}
    </a>
  );
}
