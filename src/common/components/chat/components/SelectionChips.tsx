import { Icon } from "@/common/icons/Icon";
import type { Language, MapSelection } from "@/common/types";
import { getHectaresText } from "@/common/utils/getHectaresText";

import {
  selectionOblastStyle,
  selectionPlotStyle,
  selectionRowStyle,
  selectionTextStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";

type SelectionChipsProps = { selection: MapSelection; language: Language };

/** The language is a prop, because a sent message keeps the language it was sent in. */
export function SelectionChips({ selection, language }: SelectionChipsProps) {
  const texts = CHAT_TEXTS[language].selection;
  const { plot, hectares, oblast } = selection;

  if (!plot && !oblast) {
    return null;
  }

  return (
    <div className={selectionRowStyle} role="group" aria-label={texts.label}>
      {plot && (
        <span className={selectionPlotStyle}>
          <Icon name={hectares === null ? "pin" : "plot"} />
          <span className={selectionTextStyle}>
            {hectares === null
              ? texts.markers(plot.points.length)
              : texts.area(getHectaresText(hectares, language), plot.points.length)}
          </span>
        </span>
      )}
      {oblast && (
        <span className={selectionOblastStyle} title={oblast.name}>
          <Icon name="oblast" />
          <span className={selectionTextStyle}>{oblast.name}</span>
        </span>
      )}
    </div>
  );
}
