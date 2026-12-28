import { useId, useMemo } from "react";

import { TOUR_TARGETS } from "@/common/constants";
import { useLanguage } from "@/common/hooks/useLanguage";
import { ChevronIcon } from "@/common/icons/ChevronIcon";

import { useOblastSelect } from "../hooks/useOblastSelect";
import {
  optionActiveStyle,
  optionItemStyle,
  selectBoxStyle,
  selectChevronStyle,
  selectContainerStyle,
  selectListStyle,
  selectPlaceStyle,
  selectTriggerStyle,
  selectValueStyle,
} from "../styles";
import { MAP_TEXTS } from "../texts";
import { getOblastOptions } from "../utils/oblastOptions";

type OblastSelectProps = {
  isDisabled: boolean;
  oblastCode: string;
  selectOblast: (code: string) => void;
};

export function OblastSelect({ isDisabled, oblastCode, selectOblast }: OblastSelectProps) {
  const { language } = useLanguage();
  const options = useMemo(() => getOblastOptions(language), [language]);
  const id = useId();
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const listId = `${id}-list`;

  const {
    boxRef,
    triggerRef,
    activeRef,
    isOpen,
    activeIndex,
    toggleList,
    closeList,
    setActiveIndex,
    chooseOption,
    handleKeyDown,
  } = useOblastSelect({ options, oblastCode, selectOblast });

  const selectedOption = options.find(({ code }) => code === oblastCode);

  return (
    <div className={selectContainerStyle} data-tour={TOUR_TARGETS.oblast}>
      <span id={labelId}>{MAP_TEXTS[language].toolbar.oblast}</span>
      <div className={selectPlaceStyle}>
        <div ref={boxRef} className={selectBoxStyle}>
          <button
            ref={triggerRef}
            className={selectTriggerStyle}
            type="button"
            role="combobox"
            disabled={isDisabled}
            aria-labelledby={`${labelId} ${valueId}`}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={isOpen ? listId : undefined}
            aria-activedescendant={isOpen ? `${id}-${activeIndex}` : undefined}
            onClick={toggleList}
            onBlur={closeList}
            onKeyDown={handleKeyDown}
          >
            <span id={valueId} className={selectValueStyle}>
              {selectedOption?.name}
            </span>
            <ChevronIcon className={selectChevronStyle} />
          </button>
          {isOpen && (
            <ul
              id={listId}
              className={selectListStyle}
              role="listbox"
              aria-labelledby={labelId}
              onMouseDown={(event) => event.preventDefault()}
            >
              {options.map(({ code, name }, index) => (
                <li
                  key={code}
                  ref={index === activeIndex ? activeRef : undefined}
                  id={`${id}-${index}`}
                  className={`${optionItemStyle} ${index === activeIndex ? optionActiveStyle : ""}`}
                  role="option"
                  aria-selected={code === oblastCode}
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={() => chooseOption(index)}
                >
                  {name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
