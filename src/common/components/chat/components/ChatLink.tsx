import type { Link } from "@/common/types";

import { chatLinkStyle } from "../styles";

/** Opens a new tab, so the plot and the chat are not lost. */
export function ChatLink({ name, url }: Link) {
  return (
    <a className={chatLinkStyle} href={url} target="_blank" rel="noreferrer">
      {name}
    </a>
  );
}
