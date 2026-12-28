import type { Language } from "../types";

export const BASEMAP_HOST = "https://tiles.openfreemap.org";
export const SATELLITE_HOST = "https://tiles.maps.eox.at";

export const LANGUAGES: Language[] = ["uk", "en"];
export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_COOKIE = "language";
export const LANGUAGE_COOKIE_ATTRIBUTES = "path=/; max-age=31536000; samesite=lax";

/** Values of the `data-tour` attribute: the elements the tour points at. */
export const TOUR_TARGETS = {
  selectPlot: "select-plot",
  erasePlot: "erase-plot",
  satellite: "satellite",
  oblast: "oblast",
  demoNotice: "demo-notice",
  messageForm: "message-form",
  apiKey: "api-key",
};
