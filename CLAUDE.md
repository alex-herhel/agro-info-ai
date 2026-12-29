# AgroInfo

An open public demo: a map of Ukraine where a visitor selects a plot of land by hand or by coordinates.
Stack: Next.js, TypeScript, Tailwind CSS, MapLibre GL; the server in `api/` is Python and FastAPI. No database, no land analysis and no LLM yet.

Behaviour that must not regress:
- The API key is kept only in the memory of the open tab. It is never stored, logged, shown again or sent anywhere.
- Attached documents are never read, uploaded or stored; the app keeps only the name and the size.
- The message and the selected plot or oblast are sent only to this app's server, used for one request, never stored or logged.
- The Content-Security-Policy allows only this app and the two map hosts.
- The interface works in Ukrainian and English.

## Always

- No initiative beyond the task: the owner makes the decisions.
- Files, code, comments and commit messages are in English; interface texts are in Ukrainian and English. Chat with the owner is in Russian.
- Never commit secrets or personal data; use made-up sample data.
- Ask before running anything that costs money.
- Commit, push and open a pull request only when the owner asks, and only the action asked for.

Task routing is defined in `.claude/agents/orchestrator.md`, code layout in `.claude/rules/structure.md`, branch and pull request naming in `.claude/rules/pull-requests.md`.
