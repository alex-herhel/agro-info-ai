import { TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";
import { buttonPrimaryStyle, buttonSecondaryStyle } from "@/common/styles";

import type { AgroMap } from "../hooks/useAgroMap";
import { toolbarContainerStyle } from "../styles";
import { MAP_TEXTS } from "../texts";

import { OblastSelect } from "./OblastSelect";

export function Toolbar({ agroMap }: { agroMap: AgroMap }) {
  const texts = useTexts(MAP_TEXTS).toolbar;
  const { isReady, isDrawing, isSatellite, shape, oblastCode } = agroMap;
  const { toggleDrawing, eraseShape, toggleSatellite, selectOblast } = agroMap;

  return (
    <div className={toolbarContainerStyle} role="toolbar" aria-label={texts.label}>
      <button
        className={buttonPrimaryStyle}
        type="button"
        data-tour={TOUR_TARGETS.selectPlot}
        disabled={!isReady}
        onClick={toggleDrawing}
      >
        <Icon name={isDrawing ? "close" : "plot"} />
        {isDrawing ? texts.stopDrawing : texts.startDrawing}
      </button>
      <button
        className={buttonSecondaryStyle}
        type="button"
        data-tour={TOUR_TARGETS.erasePlot}
        disabled={shape.kind === "empty"}
        onClick={eraseShape}
      >
        <Icon name="eraser" />
        {texts.erase}
      </button>
      <button
        className={buttonSecondaryStyle}
        type="button"
        data-tour={TOUR_TARGETS.satellite}
        disabled={!isReady}
        aria-pressed={isSatellite}
        onClick={toggleSatellite}
      >
        <Icon name="satellite" />
        {texts.satellite}
      </button>
      <OblastSelect isDisabled={!isReady} oblastCode={oblastCode} selectOblast={selectOblast} />
    </div>
  );
}
