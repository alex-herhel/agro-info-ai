# Code layout

A Next.js app (TypeScript, Tailwind CSS, MapLibre GL) and its server in `api/` (Python, FastAPI, returns JSON only).

```
public/mascot/          the picture of Kolos
scripts/                copies the MapLibre worker to public/maplibre/ before dev and build
  api-types/            a separate package that generates src/common/types/api.d.ts from the server
constants.ts            security headers and the server address used by next.config.ts
api/
  pyproject.toml
  app/
    main.py             creates the server and includes the module routers
    common/             error responses, handlers, models, constants, utils
    modules/<name>/     one area of the server: chat
      routers/          api_router.py, constants.py
      services/         logic that knows nothing about HTTP
      schemas/          request and response models, constants.py
      responses/        serializers.py
    mcp_server/         the climate server (MCP), a separate process
      main.py           creates the MCP server
      tools.py          the tools that MCP clients see
      climate.py        the climate of a point and its cache
      open_meteo.py     requests to Open-Meteo
      metrics.py        monthly values from daily weather
      schemas.py        models of the Open-Meteo answer
      errors.py
      constants.py
  tests/modules/<name>/
src/
  app/                  the page, the layout, their styles and icon.svg (tab icon and logo)
  proxy.ts              Content-Security-Policy; its constants are in src/constants.ts
  common/
    components/<name>/  one part of the page: chat, map, tour, header, footer
      components/       React components
      hooks/
      utils/
      data/             static data files
      constants.ts
      styles.ts
      texts.ts          interface texts in every language
      types.ts
    icons/              icon components and constants.ts with their paths
    constants/  contexts/  hooks/  styles/  types/  utils/   shared code
```

## Rules

- `src/app/` holds routes, pages and layouts only.
- Folders in `src/common/components/` do not import from each other. The page in `src/app/` connects them.
- Code goes to the shared folders of `src/common/` only when at least two parts of the page use it. Icons always go to `src/common/icons/`.
- Create a folder or a file when it is first needed; no empty placeholders.
- Constants never share a file with code: they live in `constants.ts` next to the code that uses them (`constants.mjs` in `scripts/`). This includes URLs, limits and cookie names.
- Interface texts live in `texts.ts`, in Ukrainian and English. A text is never written directly in a component. Exceptions are names that are the same in every language: they are constants.
- Function names start with a verb. React components and hooks follow the React naming.
- If nothing fits, stop and ask the owner; do not invent a new place.

## Server

- `routers/api_router.py` holds only the router object and its route handlers. Route paths are written directly in the `@router` decorators.
- `services/` knows nothing about HTTP.
- The chat reaches `mcp_server/` only through its `services/`. Models used by both servers live in `common/models.py`.
- Constants live in a `constants.py` next to the code that uses them.
- Function names start with a verb: `get_` if the function returns a value, `create_`, `update_` and so on if it performs an action. Functions registered as error handlers are named `handle_...`.
- Errors are `application/problem+json` and never repeat the input. Request bodies and coordinates are never logged.
- Never edit `src/common/types/api.d.ts` by hand: run `npm run generate:types` after a change of the API.
- Server tests live in `api/tests/modules/<name>/`.
- `api/README.md` is kept up to date.

## Styles

- Styles are Tailwind classes in `styles.ts`. Class names are not written directly in components.
- Each style is its own camelCase constant that holds one string. The name is the block, the element and `Style`: `footerLinkStyle`, `chatPanelStyle`.
- Do not group styles in an object such as `FOOTER_STYLES`.
- When a variable selects the style, use a small typed lookup that only refers to named constants, such as `authorStyles` in `chat/styles.ts`.
- Styles used by several parts of the page live in `src/common/styles/index.ts`.
- Inline styles are only for positions calculated at run time.

## Icons

- An icon is a component in `src/common/icons/`. Its path and view box are in `constants.ts` of that folder.
- `Icon` draws the simple 16x16 icons by name. An icon with its own size or animation is a separate component that takes `className`, such as `ChevronIcon` and `HandIcon`.
- Inline `<svg>` is not written in other components. Exception: the SVG of a chart comes from Recharts.
- `src/app/icon.svg` stays in `src/app/`: Next.js uses it as the tab icon.
