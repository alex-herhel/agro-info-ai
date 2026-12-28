import { useTexts } from "@/common/hooks/useTexts";

import type { AgroMap } from "../hooks/useAgroMap";
import { mapCanvasStyle, mapContainerStyle } from "../styles";
import { MAP_TEXTS } from "../texts";

import { StatusPanel } from "./StatusPanel";

export function MapView({ agroMap }: { agroMap: AgroMap }) {
  const texts = useTexts(MAP_TEXTS);

  return (
    <section className={mapContainerStyle} aria-label={texts.map.label}>
      <div ref={agroMap.containerRef} className={mapCanvasStyle} />
      <StatusPanel agroMap={agroMap} />
    </section>
  );
}
