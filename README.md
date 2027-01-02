# AgroInfo

A map of Ukraine where you draw a plot of land and ask a question about it in the chat. AI judges how the last 5 years of weather there suit farming, for example a crop, and shows weather charts.

**Live demo:** not hosted yet, the link will be here.

![The map with a plot in Poltava Oblast and the prepared example answer in the chat](docs/images/app.png)

The screenshot shows the prepared example answer, which the chat opens without a request to the server.

This is a demo: each visitor has a limited number of requests, paid by the owner of the app. There is no analysis of soil type or relief.

Stack: Next.js, TypeScript, Tailwind CSS, MapLibre GL, Recharts. Server: Python, FastAPI, MCP, LangGraph, Claude.

## Architecture

```mermaid
flowchart LR
  Browser -->|page, question and plot| Next[Next.js web app]
  Browser -->|map tiles| Maps[OpenFreeMap, EOX]
  Next -->|/api| API[API: FastAPI, LangGraph]
  API -->|question, monthly weather| Anthropic[Anthropic: Claude]
  API -->|center of the plot, MCP| Climate[Climate server: MCP]
  Climate -->|rounded point| Meteo[Open-Meteo]
  API --- Usage[(SQLite: counters)]
```

## Decisions and trade-offs

- Code prepares the real weather data and the charts; the model only judges the numbers it gets. The text of its answer is not checked by code.
- There are two model calls: a cheap check of the question first, then the answer. A question off topic stops before the weather and the second call.
- The model never gets the coordinates of the plot. The weather service gets only its center, rounded to 0.1°, so the numbers are regional, not those of one field.
- Requests per visitor and the spending of the whole demo are limited on the server. If the counters fail, nobody gets an answer: the budget matters more than availability.
- The counters are in SQLite and the API is one process. That is enough for a demo and needs no separate database, but it does not scale to several machines.
- The weather comes through a separate MCP server. It is one more process to run, but the source of the data can change without a change in the chat.
- The automated tests replace Anthropic, Open-Meteo and the clock with fakes, so they are free and work offline. They do not check the quality of the answers or the look of the page.

## License

The code is published for reference. No licence is granted; third-party data and map services keep their own terms.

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

The chat answers only when the server has an Anthropic key. Create the file `api/.env`, which git ignores, with these lines:

```sh
AGRO_INFO_ANTHROPIC_KEY=
AGRO_INFO_IP_SALT=
```

| Variable | What it is |
|---|---|
| `AGRO_INFO_ANTHROPIC_KEY` | An API key from the [Anthropic Console](https://platform.claude.com/) |
| `AGRO_INFO_IP_SALT` | A long random text, for example from `openssl rand -hex 32`. It is used to hash visitor data |
| `AGRO_INFO_REQUEST_LIMIT` | Optional: requests per visitor per month |
| `AGRO_INFO_DAILY_CAP_USD` | Optional: daily spending limit in dollars for all visitors together |
| `AGRO_INFO_MONTHLY_CAP_USD` | Optional: monthly spending limit in dollars for all visitors together |
| `AGRO_INFO_DOCS` | Optional: `true` opens the pages that describe the API (`/docs`, `/redoc`, `/openapi.json`). They are off by default |
| `FORWARDED_ALLOW_IPS` | Optional: the IP addresses or networks of your own proxies, separated by commas. The server takes the visitor's address from them. A wrong value stops the start. |

`npm run dev:api` reads the file when it starts, so stop it and start it again after a change. If one of the optional variables in the table has a wrong value, the server does not start and names the variable. Without the key or the salt the app works, but the chat says that the demo is not configured.

Open http://127.0.0.1:3001. An internet connection is needed for the map tiles and the weather. Without the climate server the chat works, but says that weather data is unavailable.

| Command | What it does |
|---|---|
| `npm run dev:api` | The server on http://127.0.0.1:8001. It restarts when its code changes |
| `npm run dev:mcp` | The climate server (MCP) on http://127.0.0.1:8002/mcp. It restarts when its code changes, which clears its saved results |
| `npm run dev` | The web app on http://127.0.0.1:3001 |
| `npm run build`, `npm start` | Production build of the web app and its start |
| `npm run typecheck` | TypeScript check. In a fresh clone run `npm run dev` or `npm run build` once before it: Next.js then creates the types it needs |
| `uv run --directory api ruff check`, `uv run --directory api ruff format --check` | Code checks of the server |
| `npm run generate:types` | Writes the API types to `src/common/types/api.d.ts`. Run it after a change of the API. Before the first run: `npm --prefix scripts/api-types ci` |
| `npm run test:api`, `npm run test:web`, `npm test` | The tests of the server, of the web app, and both |

`dev` and `build` first copy the MapLibre worker to `public/maplibre/`, so the browser loads it from this app.

The web app forwards `/api/...` to the server at `http://127.0.0.1:8001`. To use another address, set `AGRO_INFO_API_URL` without a slash at the end. `npm run build` saves the address, so for `npm start` set the variable when building.

The server looks for the climate server at `http://127.0.0.1:8002/mcp`. To use another address, set `AGRO_INFO_MCP_URL` for `npm run dev:api`.

## Tests

```sh
npm run test:api
npm run test:web
npm test
```

They cover the request and spending limits, the cost, privacy, the order and the failures of a reply, the settings, the monthly weather numbers, and the calculations of the web app, such as the area of a plot. They need no key and no internet, and use their own temporary file for the counters. A test of the web app is next to its code, in `*.test.ts`.

GitHub runs all checks and tests on every pull request and after every push to `main` (`.github/workflows/ci.yml`).

## Code layout

- `api/` - the server and the climate server, described in [its README](api/README.md)
- `api/scripts/fake_chat/` - the server with a fake model, for checks without a key
- `api/tests/` - the tests of the server
- `scripts/api-types/` - generates the API types of the web app
- `src/app/` - the pages (the map with the chat, and `/about`) and the layout
- `src/common/components/map/` - the map, the toolbar and the status panel
- `src/common/components/chat/` - the chat, the climate charts, the request counter and the prepared example answer
- `src/common/components/about/` - the page about the demo and privacy
- `src/common/components/header/`, `src/common/components/footer/` - the header with the language switch, the footer with data sources
- `src/common/components/tour/` - the tour with Kolos
- `src/common/components/<name>/` - each folder holds the components, hooks, utils, types, constants and data of one part of the page, its texts in every language (`texts.ts`) and its styles (`styles.ts`)
- `src/common/icons/` - the icon components and their paths
- the other folders in `src/common/` - code used by several parts of the page, including the current language
- `docs/images/` - the picture for this file
- `public/mascot/kolos.webp` - the picture of Kolos, generated for this project by its owner
- `src/app/icon.svg` - the logo, used both as the tab icon and in the header
- `src/proxy.ts` - Content-Security-Policy; the other security headers are in `next.config.ts`

## Working with Claude Code

`CLAUDE.md` and `.claude/` set up [Claude Code](https://code.claude.com/docs/en/overview) for this project. They work in a session started in this folder. The hooks need `jq`.

| What | What it does |
|---|---|
| Hooks (`.claude/hooks/`) | Block `pkill` and `killall`, access to `.env` files and `api/usage.sqlite3`, and a push to `main`. After an edit they run ruff on a Python file and the typecheck for a TypeScript file |
| Agent `planner` | Develops an idea into a plan with options, steps and questions. It changes nothing |
| Agent `researcher` | Reads the code and the official docs and proposes technical solutions. It changes nothing |
| Agent `builder` | Writes the code of an approved plan or a small fix |
| Agent `reviewer` | Reads the changes, runs the free checks and the chat with a fake model, and reports problems. It edits no files |
| Agent `security` | Looks for places open to attack, injection, leaks or abuse of money, and checks the dependencies for known vulnerabilities. It changes nothing |
| Skill `/publish-pr` | Looks for secrets in the changes, checks them in a clean clone and opens the pull request |
| Skill `/check-chat` | Runs the chat with a fake model: no key and no cost |
| Rules (`.claude/rules/`) | The code layout, the names of branches and pull requests |

A new feature goes through `planner`, `researcher`, `builder` and `reviewer` in this order, and the owner approves the plan before `builder` starts. A small fix needs only the last two. `security` is for the time before hosting and for changes that touch the key, the limits, input handling, headers or the exposure of the servers.

The hooks catch accidents. They are not a security boundary: a script can still open a file by itself.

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
- Questions can be typed in any language, whatever language is selected.
- English labels use the English name, then the Latin one. Places that have only a Cyrillic name (mostly streets and small places) have no label.
- Ukrainian labels use the Ukrainian name, then the local one, then the Latin one. The local name can be in another language, for example Russian.
- The names of the data sources are not translated.

To change a text, edit `texts.ts` in the folder of that part of the page. TypeScript reports a text that is missing in one of the languages.

## Tour

Kolos explains the buttons and the chat in seven short steps. While he speaks, the area between the header and the footer is dimmed and blocked, except for the element he speaks about, which is only shown clearly.

- The tour opens by itself on the first visit. The "?" button in the header opens it again from the first step.
- The cross, Escape or the last button closes it.
- The `tour` cookie holds only `seen`. To see the first visit again, delete this cookie and reload the page.
- An element the tour points at has a `data-tour` attribute with a value from `TOUR_TARGETS` in `src/common/constants`. The order of the steps is `TOUR_STEPS` in `src/common/components/tour/constants.ts`.

## Oblast list

A click or a key opens the list. Arrows, Home, End and letters move in it, Enter or Space selects, Escape closes.

## Chat

- First draw a plot on the map. An oblast alone is not enough. Without a plot the chat asks for one, and no model is called.
- A message is at most 4000 characters.
- Then the server handles the question in three steps, and the chat shows the current one: "Checking the question…", "Getting the weather…", "Thinking…". With reduced motion the dots stand still.
  1. A model says whether the question is about farming, plants or weather. If not, the chat explains what it can answer, and nothing else is done.
  2. The server gets the weather of the plot. This can take up to about 20 seconds for a new point; after a few seconds the chat says so.
  3. A model writes the answer and chooses up to four charts out of seven: mean and lowest temperature, precipitation, frost days, hot days, days with snow and topsoil moisture. They show the same numbers that the model got.
- The model judges the weather for the question: it can say that a crop suits it, is risky or does not suit it. If the question names no crop, the answer describes the conditions. The answer is an opinion of the model, not a forecast and not an agronomic norm, and can differ when the same question is asked again. A note under it says which years were judged and that soil was not considered.
- A chart shows one year by month, the latest one at first, with a line of the five-year average of each month; a list above each chart switches its year. A year counts as full 7 days after its end.
- The numbers are for the center of the plot. The reply warns about it for a plot more than about 20 km across.
- The answer is in the language of the question. A message without words is answered in the language of the interface. The warnings, the charts and the cost are always in the language of the interface.
- At the end of the reply is its cost in dollars: the check of the question, the answer and the total. It is an estimate from the tokens Anthropic reports.
- The text of the AI answer appears while the model writes it. The charts, the note under the answer and the cost appear at the end. If the answer breaks off in the middle, the text already shown is removed and a warning takes its place.
- The answer moves up until its first line is at the top, then the view stays still. If you scroll while the text grows, the app stops moving the view. Screen readers get the whole reply once, when it is ready.
- The button next to the chat title opens the chat over the whole page between the header and the footer; the same button or Escape closes it. There the charts are larger, one under another. The map stays as it was. Starting the tour closes the full page chat.
- The demo notice and the messages scroll together. The title and the message field stay in place.
- Each question is answered on its own, without the earlier messages.
- If a reply has no AI answer, the question goes back to the message field, unless a new one is already typed there. The reply says whether the request was counted; if the server did not reply at all, the chat says that it does not know.
- "Show an example answer" adds a prepared question and answer to the chat. It is a part of the web app: it sends nothing to the server and is not a request. The text was prepared for the app and is not a recorded reply of the model; the weather is the real one of a point near Poltava (49.6, 34.5) for 2021-2025, saved in `src/common/components/chat/data/example-charts.json` in the format of the API.
- When the chat is locked, it says when it opens again and offers the example, the page about the demo and the source code.

## Water and road warnings

The selected area is compared with the water and road data of the map tiles loaded on the screen. It only warns and never blocks.

- Map zoom 14 and closer (areas up to about 2 km across): all water and roads that OpenStreetMap has there. Footpaths, railways and tunnels are not checked.
- Zoom 12-14: small roads and streams are missing.
- Further out: only large rivers and roads.

The status panel says which level was used. Roads and water missing from OpenStreetMap are never found. Areas are calculated on a sphere, so they can differ from a survey by a fraction of a percent.

## Limits

Each visitor has a limited number of requests per month, and all visitors together have a daily and a monthly spending limit. Without free requests the chat is locked until the next month. When the spending limit is reached, it is locked for everybody; the page knows it before a question is typed.

Before putting the app on the internet, place a reverse proxy in front of it that sets the visitor's address itself, and name the proxy in `FORWARDED_ALLOW_IPS`.

## Author and contacts

The addresses in the footer and on the page `/about` are constants in `src/common/constants/index.ts`. `LINKEDIN_URL` and `CONTACT_EMAIL` are empty now, and an empty contact is not shown.

## Privacy

The page `/about` tells visitors the same in both languages: when something here changes, change its texts too (`src/common/components/about/texts.ts`).

- The message goes to Anthropic as typed, together with the monthly weather numbers of the center of the plot, rounded to 0.1°. The plot's coordinates are not sent there. Anthropic processes this data under [its own terms](https://www.anthropic.com/legal/commercial-terms).
- The app does not store messages and plots.
- A `visitor` cookie, which lives for a year, is used to count requests. The server stores only hashes of the data that identifies a visitor. The log in the terminal shows the IP address of each request.
- The key of the owner is only on the server. It goes to Anthropic and nowhere else, and never to the browser.
- The Content-Security-Policy allows only this app's own scripts and connections only to this app and the two map hosts. There is no analytics and there are no third-party scripts on the page. The development server has a weaker policy (`unsafe-eval` and inline styles), which Next.js needs in development.

## Data

| Data | Source | License |
|---|---|---|
| Country and oblast boundaries | [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, administrative relations of level 4, taken on 2026-12-28 | ODbL 1.0 |
| Coastline | [Land polygons](https://osmdata.openstreetmap.de/data/land-polygons.html) made from [OpenStreetMap](https://www.openstreetmap.org/copyright) data of 2026-12-27 | ODbL 1.0 |
| Map | [OpenFreeMap](https://openfreemap.org), © [OpenMapTiles](https://openmaptiles.org), data from [OpenStreetMap](https://www.openstreetmap.org/copyright) | ODbL 1.0 (data) |
| Satellite | [Sentinel-2 cloudless 2020](https://s2maps.eu) by EOX IT Services GmbH, served by [EOX::Maps](https://maps.eox.at/) (contains modified Copernicus Sentinel data 2020) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): **non-commercial use only** |
| Weather | [Open-Meteo](https://open-meteo.com/), [ERA5-Land](https://doi.org/10.24381/cds.e2161bac) (temperature, snow and soil moisture) and [ERA5](https://doi.org/10.24381/cds.adbb2d47) (precipitation). Contains modified Copernicus Climate Change Service information; the monthly and annual numbers are calculated by this app | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the free API is for **non-commercial use only** |

Only the point of the weather, rounded to 0.1°, is sent to Open-Meteo, and it is sent by the server, not by the browser. The free API has a usage limit. Recently requested points are not requested again until the climate server restarts.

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
