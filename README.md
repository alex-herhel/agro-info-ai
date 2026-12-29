# AgroInfo

A map of Ukraine where you select a plot of land by hand or by coordinates. A small server receives the chat messages and answers with climate charts of the selected area; there is no AI and no land analysis yet.

Stack: Next.js, TypeScript, Tailwind CSS, MapLibre GL, Recharts. Server: Python, FastAPI, MCP.

## Run

Node.js 22 or newer and [uv](https://docs.astral.sh/uv/) are needed. uv installs the Python packages of the server on the first start.

```sh
npm install
```

Start the server, the climate server and the web app in three terminals:

```sh
npm run dev:api
npm run dev:mcp
npm run dev
```

Open http://127.0.0.1:3001. An internet connection is needed for the map tiles and the weather. Without the climate server the chat works, but says that weather data is unavailable.

| Command | What it does |
|---|---|
| `npm run dev:api` | The server on http://127.0.0.1:8001. It restarts when its code changes |
| `npm run dev:mcp` | The climate server (MCP) on http://127.0.0.1:8002/mcp. It restarts when its code changes, which clears its saved results |
| `npm run dev` | The web app on http://127.0.0.1:3001 |
| `npm run build`, `npm start` | Production build of the web app and its start |
| `npm run typecheck` | TypeScript check. In a fresh clone run `npm run dev` or `npm run build` once before it: Next.js then creates the types it needs |
| `npm run test:api` | Tests of the server |
| `uv run --directory api ruff check`, `uv run --directory api ruff format --check` | Code checks of the server |
| `npm run generate:types` | Writes the API types to `src/common/types/api.d.ts`. Run it after a change of the API. Before the first run: `npm --prefix scripts/api-types ci` |

`dev` and `build` first copy the MapLibre worker to `public/maplibre/`, so the browser loads it from this app.

The web app forwards `/api/...` to the server at `http://127.0.0.1:8001`. To use another address, set `AGRO_INFO_API_URL` without a slash at the end. `npm run build` saves the address, so for `npm start` set the variable when building.

The server looks for the climate server at `http://127.0.0.1:8002/mcp`. To use another address, set `AGRO_INFO_MCP_URL` for `npm run dev:api`.

## Code layout

- `api/` - the server and the climate server, described in [its README](api/README.md)
- `scripts/api-types/` - generates the API types of the web app
- `src/app/` - the page and the layout
- `src/common/components/map/` - the map, the toolbar and the status panel
- `src/common/components/chat/` - the chat, the climate charts, the request counter and the API key field
- `src/common/components/header/`, `src/common/components/footer/` - the header with the language switch, the footer with data sources
- `src/common/components/tour/` - the tour with Kolos
- `src/common/components/<name>/` - each folder holds the components, hooks, utils, types, constants and data of one part of the page, its texts in every language (`texts.ts`) and its styles (`styles.ts`)
- `src/common/icons/` - the icon components and their paths
- the other folders in `src/common/` - code used by several parts of the page, including the current language
- `public/mascot/kolos.webp` - the picture of Kolos, generated for this project by its owner
- `src/app/icon.svg` - the logo, used both as the tab icon and in the header
- `src/proxy.ts` - Content-Security-Policy; the other security headers are in `next.config.ts`

## Map view

- The furthest view is the whole of Ukraine. There the map is fixed and dragging does not move it; after zooming in it pans within that view.
- Everything outside Ukraine is under a light grey overlay. Ukraine ends at the coast: the sea is outside, so a point in it is refused. The overlay over the sea is visible only on the satellite map.
- The coast is the OpenStreetMap coastline. Lakes, reservoirs and the estuaries that OpenStreetMap maps as inland water (Dniester, Southern Bug, western Syvash) are inside Ukraine. The Dnipro estuary, the Sevastopol bays and the central and eastern Syvash count as sea.
- At the closest zooms the overlay can differ from the outline by about three metres.
- Road numbers are shown as they are in OpenStreetMap.
- A plot drawn on the map can have at most 1000 points.

## Languages

The "UA" and "EN" buttons in the header switch the interface between Ukrainian and English. English is the default. The choice is kept in the `language` cookie, which holds only `uk` or `en`.

- The switch changes the interface, the map labels and new replies. Messages and charts already in the chat stay as they are.
- Coordinates and text can be typed in any language, whatever language is selected.
- English labels use the English name, then the Latin one. Places that have only a Cyrillic name (mostly streets and small places) have no label.
- Ukrainian labels use the Ukrainian name, then the local one, then the Latin one. The local name can be in another language, for example Russian.
- The names of the data sources are not translated.

To change a text, edit `texts.ts` in the folder of that part of the page. TypeScript reports a text that is missing in one of the languages.

## Tour

Kolos explains the buttons and the chat in eight short steps. While he speaks, the area between the header and the footer is dimmed and blocked, except for the element he speaks about, which is only shown clearly.

- The tour opens by itself on the first visit. The "?" button in the header opens it again from the first step.
- The cross, Escape or the last button closes it.
- The `tour` cookie holds only `seen`. To see the first visit again, delete this cookie and reload the page.
- An element the tour points at has a `data-tour` attribute with a value from `TOUR_TARGETS` in `src/common/constants`. The order of the steps is `TOUR_STEPS` in `src/common/components/tour/constants.ts`.

## Oblast list

A click or a key opens the list. Arrows, Home, End and letters move in it, Enter or Space selects, Escape closes.

## Chat

- Type coordinates (latitude first, at least three points for a plot) or attach one document with the plus button or by dropping it on the message field.
- The message and the selection go to the server, which answers what it received and adds the climate of the area. The selection is the plot typed in this message, otherwise the plot drawn on the map, otherwise the oblast from the list.
- Coordinates that do not make a plot (outside Ukraine, fewer than three points, crossing lines) are answered in the browser and are not sent. A message is at most 4000 characters.
- For a plot or an oblast the reply has three charts by month: mean temperature, precipitation and frost days, each an average of the last 10 full years. A year counts as full 7 days after its end.
- The numbers are for one point: the center of the plot or one point of the oblast. The reply warns about it for an oblast and for a plot more than about 20 km across.
- A request that failed because the server or the weather data is unavailable does not count towards the limit.
- Allowed files: PDF, DOC, DOCX, TXT, CSV, GeoJSON, KML, PNG, JPG and WebP, up to 10 MB. The type is checked by the file extension only.
- Documents are not analysed yet. The app keeps only the name and the size of the file, in the memory of the tab, and never reads, uploads or stores its content.
- A message with a file counts towards the limit of two requests, except when it also has text for the server and the server or the weather data is unavailable.

## Water and road warnings

The selected area is compared with the water and road data of the map tiles loaded on the screen. It only warns and never blocks.

- Map zoom 14 and closer (areas up to about 2 km across): all water and roads that OpenStreetMap has there. Footpaths, railways and tunnels are not checked.
- Zoom 12-14: small roads and streams are missing.
- Further out: only large rivers and roads.

The status panel says which level was used. Roads and water missing from OpenStreetMap are never found. Areas are calculated on a sphere, so they can differ from a survey by a fraction of a percent.

## API key

What is protected:

- The key is kept only in the memory of the open tab. It is not written to storage, cookies, the URL or logs, and disappears on reload.
- It is never shown again after it is entered, and this version sends it nowhere.
- The Content-Security-Policy allows only this app's own scripts and connections only to this app and the two map hosts. There is no analytics and there are no third-party scripts on the page.

What is not protected:

- Browser extensions, malware and anyone with access to the open tab or its developer tools can read the key.
- A malicious npm package in the build would run as this app's own code.
- The clipboard keeps the key if it was pasted.
- The development server has a weaker policy (`unsafe-eval` and inline styles), which Next.js needs in development.

The limit of two requests is counted in the tab and resets on reload. The server does not check it yet.

## Data

| Data | Source | License |
|---|---|---|
| Country and oblast boundaries | [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, administrative relations of level 4, taken on 2026-12-28 | ODbL 1.0 |
| Coastline | [Land polygons](https://osmdata.openstreetmap.de/data/land-polygons.html) made from [OpenStreetMap](https://www.openstreetmap.org/copyright) data of 2026-12-27 | ODbL 1.0 |
| Map | [OpenFreeMap](https://openfreemap.org), © [OpenMapTiles](https://openmaptiles.org), data from [OpenStreetMap](https://www.openstreetmap.org/copyright) | ODbL 1.0 (data) |
| Satellite | [Sentinel-2 cloudless 2020](https://s2maps.eu) by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2020) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): **non-commercial use only** |
| Weather | [Open-Meteo](https://open-meteo.com/), [ERA5-Land](https://doi.org/10.24381/cds.e2161bac) (temperature) and [ERA5](https://doi.org/10.24381/cds.adbb2d47) (precipitation). Contains modified Copernicus Climate Change Service information; the monthly and annual numbers are calculated by this app | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the free API is for **non-commercial use only** |

Only the point of the weather, rounded to 0.1°, is sent to Open-Meteo, and it is sent by the server, not by the browser. The free limit is 600 calls a minute, 5,000 an hour and 10,000 a day. Ten years of data for one new point count as about 78 calls, so about 7 new points a minute, 63 an hour and 127 a day. Repeated points are not requested again until the climate server restarts.

`src/common/components/map/data/boundaries.json` (1.8 MB, about 560 KB compressed) is a TopoJSON file with the oblasts, the country outline (`ukraine`) and the borders between oblasts (`borders`), all cut along the coast. They share the same lines, so their edges always match. The original lines were simplified by at most 2 m.

To refresh the oblasts, get the relations with `ISO3166-2` starting with `UA-` from the [Overpass API](https://overpass-api.de), join their lines into polygons and simplify them with `mapshaper` (`-simplify dp interval=2 keep-shapes`). To cut them along the coast, download the split WGS84 land polygons (about 900 MB, keep them outside the repository) and run, with `oblasts.json` as the oblasts:

```sh
npx -p mapshaper mapshaper-xl 16gb land_polygons.shp -clip bbox=21,43,42,54 -dissolve -explode -o land.geojson
npx mapshaper land.geojson -clip bbox=22,44,41,53 -simplify dp interval=2 keep-shapes -clean -o coast.geojson
npx mapshaper -i oblasts.json coast.geojson combine-files -clip target=oblasts coast -clean target=oblasts -o clipped.json format=topojson target=oblasts quantization=1000000
npx mapshaper clipped.json -dissolve target=oblasts + name=ukraine -innerlines target=oblasts + name=borders -dissolve target=borders -o boundaries.json format=topojson target=oblasts,ukraine,borders quantization=1000000
```

After a refresh update `UKRAINE_BOUNDS` and look at the coast on the satellite map: `MASK_TILE_OPTIONS` was chosen for this exact file.

The boundaries follow OpenStreetMap, so they can differ slightly from other maps such as Google Maps.
