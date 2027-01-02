# AgroInfo

An open public demo: a visitor selects a plot of land on a map of Ukraine and asks about it in the chat. AI judges how the last 5 years of weather there suit farming.
Stack: Next.js, TypeScript, Tailwind CSS, MapLibre GL, Recharts; the server in `api/` is Python, FastAPI, LangGraph, MCP and SQLite.

Flow: the code checks that there is a plot -> Claude Haiku checks the question cheaply -> the MCP server gets the weather from Open-Meteo -> Claude Haiku streams the answer, with charts and the cost.

## Commands

- Run: `npm run dev:api` (8001), `npm run dev:mcp` (8002), `npm run dev` (3001).
- Check: `npm run typecheck`, `npm run build`, `uv run --directory api ruff check`, `uv run --directory api ruff format --check`.
- After a change of the API: `npm run generate:types`.
- Test: `npm test`, or `npm run test:api` and `npm run test:web`. Free and offline. CI runs all checks on every pull request.

## Behaviour that must not regress

- The owner's Anthropic key is read from the environment on the server and goes only to Anthropic. It is never logged, stored, sent to the browser, or put in an error text, an event, a trace or the state of the graph.
- The message and the plot are sent only to this app's servers, used for one request, never stored or logged. Anthropic gets the message as typed and the monthly weather numbers of the center of the plot, rounded to 0.1°; the plot never goes there. Only that rounded point is sent to Open-Meteo. Its monthly numbers stay in the memory of the MCP server until restart. The plot's coordinates never appear in logs, events, responses or error texts.
- Every reply that used a model shows its cost, step by step; only a call that broke off, such as a timeout, has no numbers. No model is called without a plot, without the server's secrets, over the visitor's limit or over the daily or monthly cap.
- Each visitor has a limited number of requests and all visitors together daily and monthly spending limits; the server enforces both and stores no raw identifying data. If the storage fails, nobody gets an answer.
- The Content-Security-Policy allows only this app and the two map hosts.
- The interface works in Ukrainian and English.

## Always

- No initiative beyond the task: the owner makes the decisions.
- Files, code, comments and commit messages are in English; interface texts are in Ukrainian and English. Chat with the owner is in Russian.
- Never commit secrets or customer data; the repository is public. Never read `api/.env`.
- Ask before anything that costs money. Any chat request to a server with the real key does.
- Commit, push and open a pull request only when the owner asks, and only the action asked for.

## How to work

- New feature: `planner` -> `researcher` -> the owner approves the plan -> `builder` -> `reviewer`. That approval is the only planned stop.
- Small fix: `builder` -> `reviewer`. A question: answer it directly.
- `security`: before hosting, and after changes that touch the key, the limits, input handling, headers or the exposure of the servers.
- Skip an agent that adds nothing and say which one.
- Agents do not see the chat and cannot ask the owner: give them the task with its context, and pass their questions to him.
- Publish only with the skill `publish-pr`, when the owner asks.

## Where to look

- Code layout: `.claude/rules/structure.md`. Branches and pull requests: `.claude/rules/pull-requests.md`.
- Skill `check-chat`: the chat with a fake model, free.
