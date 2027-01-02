# API

The server of AgroInfo: a JSON API under `/api`, and a separate climate server that speaks MCP. The API calls the climate server and Anthropic; the climate server calls [Open-Meteo](https://open-meteo.com/).
How to install, configure and run it is described in the [root README](../README.md).

## Folders

Paths are relative to `app/`; `main.py` creates the server. Every folder has its own `constants.py`. Imports go one way: `fastapi_chat_api` -> `harness` -> `langgraph_flow` -> `llm_connect` and `mcp_client`; `common` imports none of them.

| Folder | What is there |
|---|---|
| `fastapi_chat_api/` | The chat addresses (`api_router.py`), the request and response formats (`schemas.py`), the reply turned into events (`serializers.py`), the visitor of a request (`visitor.py`), the size of a plot (`plot.py`), the error answers (`error_handlers.py`, `error_schemas.py`), the error format in the API description (`openapi.py`) |
| `harness/` | What surrounds the model: the way of every message (`chat_runner.py`, start here), the key and other settings (`settings.py`), the limits and their storage (`limits.py`, `usage_store.py`, `queries.py`) |
| `langgraph_flow/` | The order of the steps (`graph.py`), what each step does (`steps.py`), what they pass to each other (`state.py`), the reply they make (`schemas.py`) |
| `llm_connect/` | The only place that calls Claude (`client.py`), the settings of the two calls and the prices (`models.py`), tokens and dollars (`cost.py`), the prompts (`prompts.py`), the messages for the model (`messages.py`), the answers it must return (`schemas.py`), time limits of the calls (`constants.py`) |
| `mcp_client/` | Asks the climate server for the weather of the center of the plot |
| `mcp_server/` | The climate server, a separate process: `main.py` creates it, `tools.py` holds its only tool, `climate.py` the saved results, `open_meteo.py` the request, `metrics.py` the monthly values of each year |
| `common/` | What several folders use: the climate models (`models.py`), the log helpers (`logs.py`), the codes of steps, warnings and charts (`constants.py`) |

`scripts/fake_chat/`, next to `app/`, starts the same server with a fake model, for development only: `main.py` sets a fake key and a temporary file for the counters, `model.py` answers instead of Anthropic with a fixed text. A question with the word "joke" is off topic for it. The weather is real. How to run it is in [the `check-chat` skill](../.claude/skills/check-chat/SKILL.md).

`tests/` has the same folders as `app/`. `fakes.py` replaces Anthropic, Open-Meteo and the clock, `conftest.py` prepares every test, `helpers.py` has the visitor that asks questions, `constants.py` the sample data. Start reading with `harness/test_request_limit.py`.

## Path of a message

1. `api_router.py` gets the body, already checked by `schemas.py`, and the visitor from `visitor.py`.
2. `chat_runner.py` checks the plot, the key and the limits. If one of them fails, the reply is only a warning and no model is called.
3. `graph.py` runs the steps. After a problem it stops:

```
classify -> fetch_weather -> write_answer
```

| Step | What it does |
|---|---|
| `classify` | The model gets only the question and returns `category` (`AGRO_QUESTION` or `NO_RELATED_QUESTION`) and `score` from 0 to 100. The question passes with `AGRO_QUESTION` and at least `MIN_AGRO_SCORE` (50) |
| `fetch_weather` | Calls the climate server |
| `write_answer` | The model gets the question and the table of all seven metrics, and returns `answer` and `charts`. New parts of the answer are sent on while it writes. Repeated charts are removed and at most four are kept |

4. `chat_runner.py` records the cost, and `serializers.py` turns every part into an event.

## `POST /api/chat`

```json
{
  "message": "Is this land good for wheat?",
  "plot": [[31.50, 49.60], [31.52, 49.60], [31.52, 49.59]],
  "language": "en"
}
```

- `message`: 1 to 4000 characters without the spaces around it.
- `plot`: 3 to 1000 points inside the bounding box of Ukraine, longitude first, or `null`. It is required.
- `language`: the language of the interface, `en` (default) or `uk`. The answer uses it only when the message has no words.
- Unknown fields are refused.

The response is `application/jsonl`: one JSON object per line.

```
{"type":"stage","stage":"classify"}
{"type":"stage","stage":"fetch_weather"}
{"type":"stage","stage":"write_answer"}
{"type":"delta","text":"These years "}
{"type":"delta","text":"suit wheat."}
{"type":"result","blocks":[...],"is_counted":true}
```

- `stage`: this step has started.
- `delta`: the next piece of the answer.
- `result` comes once and is always the last line. Its `blocks` are the whole reply, so the pieces are only a preview. `is_counted` says whether this message was taken from the visitor's requests. A response that ends without it has failed.
- `Cache-Control: no-transform` tells proxies not to compress the stream, because compression can hold the pieces back.

The blocks (the numbers are examples):

```json
{ "type": "chart", "metric": "temperature", "series": [{ "year": 2021, "monthly": [-1.6, "...12 values"], "annual": 9.5 }] }
{ "type": "warning", "code": "large_plot" }
{ "type": "text", "text": "These years suit wheat.", "from_year": 2021, "to_year": 2025 }
{
  "type": "cost",
  "steps": [
    { "name": "classify", "model": "claude-haiku-5-5", "input_tokens": 400, "output_tokens": 20, "usd": 0.00005 },
    { "name": "write_answer", "model": "claude-haiku-5-5", "input_tokens": 3000, "output_tokens": 400, "usd": 0.0005 }
  ],
  "total_usd": 0.00055
}
```

The status is 200 with all of these warnings:

| Code | Meaning |
|---|---|
| `plot_required` | There is no plot |
| `not_configured` | The key or the salt is not set |
| `no_requests_left` | The visitor has used all requests of this month |
| `budget_reached` | The daily or the monthly spending limit is reached. The chat is locked and says that it opens again later |
| `off_topic` | The question did not pass `classify` |
| `weather_unavailable` | Open-Meteo or the climate server did not answer |
| `refused` | The model refused to answer |
| `ai_unavailable` | The model gave no usable answer, or the server failed. The log has the type of the error, such as `AuthenticationError` for a wrong key |
| `large_plot` | The plot is more than about 20 km across, the numbers are for its center |

If the weather has arrived but `write_answer` failed, three default charts are shown.

## `GET /api/chat/limit`

Returns `total`, the visitor's requests per month, and `left`, how many of them remain. `is_budget_reached` says whether the daily or the monthly spending limit is reached, so the chat can say it in advance; the amounts are not in the response. Reading takes no write lock.

## Health

`GET /api/health` on the API and `GET /health` on the climate server return `{ "status": "ok" }` when the server is alive. They do not check the counters, the weather or the model.

## Limits

Each visitor has a limited number of requests per month, and all visitors together have a daily and a monthly spending limit. Without free requests the chat is locked until the next month, and at the spending limit for everybody.

A file of counters made before the daily limit is upgraded by the server at the next chat request. Its old requests count only towards the month.

Before putting the app on the internet, place a reverse proxy in front of it that sets the visitor's address itself, and name the proxy in `FORWARDED_ALLOW_IPS`.

## Models and cost

- Both calls use `claude-haiku-5-5` with low effort; `classify` runs without thinking. To change a model, edit `llm_connect/constants.py` and add its price to `MODEL_PRICES` in `llm_connect/models.py`.
- The [prices](https://platform.claude.com/docs/en/about-claude/pricing) are $0.10 per million input tokens and $0.50 per million output tokens, for prompts up to 100,000 tokens. The thinking of the model counts as output.
- The cost is an estimate from the tokens Anthropic reports.
- When the visitor leaves, the graph and the call to Anthropic are stopped.
- `ANSWER_PROMPT` tells the model to judge only by the table, to name years and months, and to say that soil type, fertility and relief were not considered. Code does not check the text of the answer.

## Time limits

| What | Seconds |
|---|---|
| `classify` | 10 |
| Open-Meteo, inside the climate server | 20 |
| `fetch_weather`, the whole request to the climate server | 21.5 |
| `write_answer` | 20 |
| All steps together | 51.5 |
| The browser, for the whole reply | 55 |
| Next.js, silence of the server | 30 |

Every step starts with a `stage` event, so the silence is never longer than one step. Nothing is retried.

## Climate server

The MCP server has one tool, `get_climate(latitude, longitude)`. For each of the last 5 full years it returns 12 monthly values and the value of the year. A year counts as full 7 days after its end.

| Metric | A month and a year |
|---|---|
| `temperature` | Mean of the daily means, °C |
| `precipitation` | Total, mm |
| `lowest_temperature` | Lowest daily minimum, °C |
| `frost_days` | Days with a minimum below 0 °C |
| `hot_days` | Days with a maximum of 30 °C or more |
| `snow_days` | Days with a mean snow depth of 1 cm or more |
| `soil_moisture` | Mean moisture of the top 7 cm, % of volume |

They are defined in `METRIC_RULES`.

- The air temperature is at a height of 2 m.
- Missing days are skipped and do not lower a total. If more than half of the days of a month are missing, the weather is unavailable.
- The point is rounded to 0.1° before the request. The monthly numbers of the last 100 points are kept in memory until the server restarts; the daily weather and failures are not kept.
- The model is `era5_seamless`: temperature, snow and soil moisture from ERA5-Land, precipitation from ERA5. In `era5_land` Open-Meteo has no precipitation.
- It is for local use: do not open its port to a network.

## Errors and privacy

- Every error is `application/problem+json` (RFC 9457) with `"service": "agro-info-ai"`. It names the wrong field and never repeats the input. Status 400 means that the request could not be accepted.
- The key goes to `https://api.anthropic.com` and nowhere else. It is not in the state of the graph, events, logs or error texts. LangSmith tracing is off even when its environment variables are set, and `ANTHROPIC_API_KEY` and `ANTHROPIC_BASE_URL` are ignored.
- Anthropic gets the message as typed, the monthly weather numbers of the rounded point, the date and the language, not the plot's coordinates.
- Messages and coordinates are never stored or logged. The plot is not in the state of the graph or in the response. Only the rounded point goes to Open-Meteo, and only the monthly weather numbers of that point are kept in memory.
- If the weather, the model or the counters fail, only the type of the error is logged. The access log in the terminal holds the IP address, the method, the path and the status. An unexpected error is logged with its type and the code lines it came from, without its message and values.
