import type { Map as MapLibreMap } from "maplibre-gl";

import type { Language } from "@/common/types";

import { CONTROL_SELECTORS } from "../constants";
import { MAP_TEXTS } from "../texts";
import type { ControlName } from "../types";

/** MapLibre takes these texts only when the map is created, so they are changed on the page. */
export function updateControlLanguage(map: MapLibreMap, language: Language) {
  const { canvas, ...buttons } = MAP_TEXTS[language].controls;

  map.getCanvas().setAttribute("aria-label", canvas);

  Object.entries(buttons).forEach(([name, text]) => {
    const button = map.getContainer().querySelector(CONTROL_SELECTORS[name as ControlName]);

    button?.setAttribute("title", text);
    button?.setAttribute("aria-label", text);
  });
}
