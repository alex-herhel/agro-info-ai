import { useLanguage } from "@/common/hooks/useLanguage";
import { getHectaresText } from "@/common/utils/getHectaresText";

import type { AgroMap } from "../hooks/useAgroMap";
import { statusAreaStyle, statusContainerStyle, statusErrorStyle } from "../styles";
import { MAP_TEXTS } from "../texts";
import { getHectares } from "../utils/geometry";

import { TerrainStatus } from "./TerrainStatus";

export function StatusPanel({ agroMap }: { agroMap: AgroMap }) {
  const { language } = useLanguage();
  const texts = MAP_TEXTS[language];
  const { hasLoadError, isDrawing, drawingError, shape, terrain, isChecking } = agroMap;
  const hectares = shape.kind === "area" ? getHectares(shape.points) : null;

  return (
    <div className={statusContainerStyle} role="status">
      {hasLoadError && <p className={statusErrorStyle}>{texts.map.loadError}</p>}
      {isDrawing && <p>{texts.map.drawingHint}</p>}
      {drawingError && <p className={statusErrorStyle}>{texts.drawingErrors[drawingError]}</p>}
      {hectares !== null && (
        <p className={statusAreaStyle}>
          {texts.map.area} {getHectaresText(hectares, language)} {texts.map.hectares}
        </p>
      )}
      {(terrain || isChecking) && <TerrainStatus terrain={terrain} />}
    </div>
  );
}
