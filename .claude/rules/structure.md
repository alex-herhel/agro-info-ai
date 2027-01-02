# Code layout

A Next.js app (TypeScript, Tailwind CSS, MapLibre GL) and its server in `api/` (Python, FastAPI, returns JSON only).

```
public/mascot/          the picture of Kolos
docs/images/            pictures for the README
scripts/                copies the MapLibre worker to public/maplibre/ before dev and build
  api-types/            a separate package that generates src/common/types/api.d.ts from the server
constants.ts            security headers and the server address used by next.config.ts
vitest.config.mjs       settings of the web tests
api/
  pyproject.toml
  app/
    main.py             creates the server and includes the chat addresses
    fastapi_chat_api/   the chat addresses, the request and response formats
      api_router.py     the route handlers
      schemas.py        request and response models
      serializers.py    turns the reply into events
      visitor.py        the visitor of a request
      error_handlers.py the error responses
      error_schemas.py  error response models
      openapi.py        corrects the error format in the API schema
      plot.py           checks whether the plot is large
    harness/            our harness: what surrounds the model
      chat_runner.py    the way of every message, the entry point
      settings.py       the owner's key and the other environment variables
      limits.py         request and spending limits
      usage_store.py    the storage of usage data
      queries.py        its SQL texts
      constants.py      variable names, defaults, held prices
    langgraph_flow/     the graph
      graph.py          the order of the steps
      steps.py          what each step does
      state.py          what the steps pass to each other
      schemas.py        the reply and its parts
    llm_connect/        the connection to Claude
      client.py         the only place that calls Anthropic
      models.py         the settings of each call and the prices
      cost.py           tokens and dollars
      prompts.py        the prompts
      messages.py       the messages for the model
    mcp_client/         calls the MCP server from the chat
    mcp_server/         the MCP server, a separate process: Open-Meteo and the monthly numbers
    common/             only what two or more folders use
  tests/                the same folders as app/, with test_<subject>.py
    conftest.py         prepares every test
    fakes.py            Anthropic, Open-Meteo and the clock
    helpers.py          the visitor that asks questions, and its replies
    constants.py        sample data
  scripts/              development only, the app never imports it
    fake_chat/          the server with a fake model, for the check-chat skill
src/
  app/                  the two pages, the layout, their styles and icon.svg (tab icon and logo)
  proxy.ts              Content-Security-Policy; its constants are in src/constants.ts
  common/
    components/<name>/  one part of the page: chat, map, tour, header, footer, about
      components/       React components
      hooks/
      utils/
      data/             static data files
      constants.ts      or a constants/ folder with an index.ts when there are several subjects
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
- Constants never share a file with code: they live in `constants.ts` next to the code that uses them, or in a `constants/` folder with an `index.ts` when there are several subjects (`constants.mjs` in `scripts/`). This includes URLs, limits and names.
- Interface texts live in `texts.ts`, in Ukrainian and English. A text is never written directly in a component. Exceptions are names that are the same in every language: they are constants.
- Function names start with a verb. React components and hooks follow the React naming.
- If nothing fits, stop and ask the owner; do not invent a new place.

## Server

- A folder in `api/app/` is named after its technology or its job. Files inside it are flat, without subfolders. A folder has `constants.py`, `schemas.py` and `errors.py` when it needs them.
- `api_router.py` holds only the router object and its route handlers. Route paths are written directly in the `@router` decorators.
- Only `fastapi_chat_api/` knows about HTTP.
- Imports go one way: `fastapi_chat_api` -> `harness` -> `langgraph_flow` -> `llm_connect` and `mcp_client`.
- `mcp_server/` is a separate process: the chat reaches it only through `mcp_client/`. They share only `common/`.
- Only `llm_connect/client.py` calls Anthropic. The key is read in `harness/settings.py`, passed explicitly, and never enters the state of the graph, an event, a log or an error text. LangSmith tracing stays off.
- No model is called before `harness/limits.py` has allowed the request.
- SQL texts live in `harness/queries.py` and are executed only by `harness/usage_store.py`.
- Constants live in a `constants.py` next to the code that uses them. Exceptions with only constants inside: `prompts.py`, `queries.py` and `models.py` in `llm_connect/`.
- Function names start with a verb: `get_` if the function returns a value, `check_` if it only validates, `create_`, `update_` and so on if it performs an action. Functions registered as error handlers are named `handle_...`. The steps in `langgraph_flow/steps.py` are named as the steps of the graph.
- Errors are `application/problem+json` and never repeat the input. Request bodies and coordinates are never logged.
- Never edit `src/common/types/api.d.ts` by hand: run `npm run generate:types` after a change of the API.
- `api/README.md` is kept up to date.

## Tests

- A test checks one behaviour, and its name is a full sentence.
- Only what lies outside the code is replaced: Anthropic, Open-Meteo, the clock, the environment variables and with them the counters file, the address of the MCP server, which then runs inside the test, and `fetch` in web tests. Tests never use the network or a real key.
- A web test is next to its code: `<file>.test.ts`. It covers functions, not components.
- Sample data used by one test file may stay in that file. Fixtures are named as things, not verbs; `start_app`, which gives a function, is the exception.
- Tests may import the fake model from `api/scripts/fake_chat/`.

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
