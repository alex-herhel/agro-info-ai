import type { DataSource, Language, Link } from "../types";

export const BASEMAP_HOST = "https://tiles.openfreemap.org";
export const SATELLITE_HOST = "https://tiles.maps.eox.at";

export const LANGUAGES: Language[] = ["uk", "en"];
export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_COOKIE = "language";
export const LANGUAGE_COOKIE_ATTRIBUTES = "path=/; max-age=31536000; samesite=lax";

export const ABOUT_PATH = "/about";
export const SOURCE_CODE_URL = "https://github.com/alex-herhel/agro-info-ai";

/** The owner fills in these two. While a value is empty, the contact is not on the site. */
const LINKEDIN_URL: string = "";
const CONTACT_EMAIL: string = "";

/** Shown through `getContacts`, which leaves out the empty ones. */
export const AUTHOR_CONTACTS: Link[] = [
  { name: "GitHub: alex-herhel", url: "https://github.com/alex-herhel" },
  { name: "LinkedIn", url: LINKEDIN_URL },
  { name: CONTACT_EMAIL, url: CONTACT_EMAIL && `mailto:${CONTACT_EMAIL}` },
];

export const OPEN_METEO: Link = { name: "Open-Meteo.com", url: "https://open-meteo.com/" };

export const DATA_SOURCES: DataSource[] = [
  {
    name: "© OpenStreetMap contributors",
    url: "https://www.openstreetmap.org/copyright",
    license: { name: "ODbL", url: "https://opendatacommons.org/licenses/odbl/1-0/" },
  },
  { name: "© OpenMapTiles", url: "https://openmaptiles.org" },
  { name: "OpenFreeMap", url: "https://openfreemap.org" },
  {
    name: "Sentinel-2 cloudless by EOX",
    url: "https://s2maps.eu",
    license: { name: "CC BY-NC-SA 4.0", url: "https://creativecommons.org/licenses/by-nc-sa/4.0/" },
  },
  { name: "EOX::Maps", url: "https://maps.eox.at/" },
  {
    ...OPEN_METEO,
    license: { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
  },
];

/** Values of the `data-tour` attribute: the elements the tour points at. */
export const TOUR_TARGETS = {
  selectPlot: "select-plot",
  erasePlot: "erase-plot",
  satellite: "satellite",
  oblast: "oblast",
  demoNotice: "demo-notice",
  messageForm: "message-form",
};
