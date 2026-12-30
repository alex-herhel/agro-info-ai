import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";

import { chatExpandStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";

type ExpandButtonProps = { isExpanded: boolean; toggleExpanded: () => void };

export function ExpandButton({ isExpanded, toggleExpanded }: ExpandButtonProps) {
  const texts = useTexts(CHAT_TEXTS);
  const label = isExpanded ? texts.collapse : texts.expand;

  return (
    <button
      className={chatExpandStyle}
      type="button"
      title={label}
      aria-label={label}
      onClick={toggleExpanded}
    >
      <Icon name={isExpanded ? "collapse" : "expand"} />
    </button>
  );
}
