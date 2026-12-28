import { useLanguage } from "@/common/hooks/useLanguage";

import { statusDetailStyle, statusWarningListStyle, statusWarningStyle } from "../styles";
import { MAP_TEXTS } from "../texts";
import type { TerrainCheck } from "../types";
import { getCrossingText } from "../utils/crossingText";

export function TerrainStatus({ terrain }: { terrain: TerrainCheck | null }) {
  const { language } = useLanguage();
  const texts = MAP_TEXTS[language];

  if (!terrain) {
    return <p className={statusDetailStyle}>{texts.terrain.checking}</p>;
  }

  const { crossings, detail } = terrain;

  return (
    <>
      {crossings.length > 0 ? (
        <div className={statusWarningStyle}>
          <p>{texts.terrain.crosses}</p>
          <ul className={statusWarningListStyle}>
            {crossings.map((crossing) => (
              <li key={crossing.kind}>{getCrossingText(crossing, language)}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p>{texts.terrain.clear}</p>
      )}
      <p className={statusDetailStyle}>{texts.terrainDetail[detail]}</p>
    </>
  );
}
