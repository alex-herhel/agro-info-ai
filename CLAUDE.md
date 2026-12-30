# AgroInfo

An open public demo: a map of Ukraine where a visitor selects a plot of land by hand or by coordinates.
Stack: Next.js, TypeScript, Tailwind CSS, MapLibre GL, Recharts; the server in `api/` is Python and FastAPI, with a separate MCP climate server in `api/app/mcp_server/`, which calls Open-Meteo. With the visitor's own Anthropic key, a LangGraph graph in `api/` asks Claude to assess the last 5 years of weather of the selected area. No database and no analysis of soil type or relief yet.

Behaviour that must not regress:
- The API key is kept only in the memory of the open tab. It goes in the `X-Anthropic-Key` header through this app's server to Anthropic and nowhere else. It is never stored, logged, shown again, put in a URL, a body, an error text, a trace or the state of the graph.
- Attached documents are never read, uploaded or stored; the app keeps only the name and the size.
- The message and the selected plot or oblast are sent only to this app's servers, used for one request, never stored or logged there. With a key, the message also goes to Anthropic; the server first removes the coordinates typed in it. The selection and coordinates never go to Anthropic. Only the center of the plot (or the point of the oblast), rounded to 0.1°, is sent to Open-Meteo. With a key, Anthropic also gets the monthly weather numbers of that rounded point. The monthly weather numbers of that rounded point are kept in server memory, for the last 100 points, until restart. Coordinates never appear in logs or error texts.
- Every model answer shows its cost, step by step. Without a key no model is called.
- The Content-Security-Policy allows only this app and the two map hosts.
- The interface works in Ukrainian and English.

## Always

- No initiative beyond the task: the owner makes the decisions.
- Files, code, comments and commit messages are in English; interface texts are in Ukrainian and English. Chat with the owner is in Russian.
- Never commit secrets or personal data; use made-up sample data.
- Ask before running anything that costs money.
- Commit, push and open a pull request only when the owner asks, and only the action asked for.

Task routing is defined in `.claude/agents/orchestrator.md`, code layout in `.claude/rules/structure.md`, branch and pull request naming in `.claude/rules/pull-requests.md`.
