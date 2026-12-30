---
name: check-chat
description: Runs the chat of this app end to end with a fake model, without a key and without cost, and checks the replies. Use after a change in api/ or in the chat of the web app.
---

# Check the chat with a fake model

`api/scripts/fake_chat/` starts the real server, but Anthropic is replaced by a fixed answer inside the process. The key is fake and the counters are in a new temporary folder, so the servers on 3001, 8001 and 8002 and `api/usage.sqlite3` stay untouched. The weather is real: Open-Meteo is free, but keep to one point.

**Never send a chat request to port 8001: with the real key it costs money and needs the owner's approval.**

## Run

Start both servers in one command and keep their PIDs. If a port is taken, stop and ask: 8012 is also written in `api/scripts/fake_chat/constants.py`.

```sh
LOGS=$(mktemp -d)
uv run --directory api uvicorn --factory app.mcp_server.main:create_app --port 8012 > "$LOGS/mcp.log" 2>&1 & MCP_PID=$!
uv run --directory api uvicorn --factory scripts.fake_chat.main:create_fake_app --port 8011 > "$LOGS/api.log" 2>&1 & API_PID=$!
sleep 5

ask() {
  echo "== $1"
  curl -sN http://127.0.0.1:8011/api/chat -H 'content-type: application/json' \
    -d "{\"message\": \"$1\", \"plot\": $2}" |
    jq -c 'if .type == "result" then .blocks[] | del(.series) else . end'
  curl -s http://127.0.0.1:8011/api/chat/limit | jq -c .
}

PLOT='[[31.50, 49.60], [31.52, 49.60], [31.52, 49.59]]'
ask 'Is it good for wheat?' null
ask 'Is it good for wheat?' "$PLOT"
ask 'Tell me a joke' "$PLOT"
ask 'Is it good for corn?' "$PLOT"
ask 'Is it good for barley?' "$PLOT"

kill $API_PID $MCP_PID
cat "$LOGS/api.log" "$LOGS/mcp.log"
```

## What to check

| Request | Expected | Left |
|---|---|---|
| No plot | Only the warning `plot_required` | the full limit |
| Question about farming | The stages `classify`, `fetch_weather`, `write_answer`, several `delta`, then three charts, the text and the cost of two steps with the total | one less |
| Off topic (the word "joke") | The stage `classify`, the warning `off_topic`, the cost of one step | one less again |
| Another question about farming | The same as for the first question about farming | one less again |
| Limit reached | Only the warning `no_requests_left`, no stages | none |

The logs must hold no message, no coordinates and no key.

`weather_unavailable` in the second request means that Open-Meteo or the climate server did not answer: look at the logs.

## In the browser

Only if the web app changed. Next.js runs one development server per folder, so if the owner's is running, use a clean clone with `npm ci`. Start the two servers above without the `kill`, then run `AGRO_INFO_API_URL=http://127.0.0.1:8011 npx next dev -H 127.0.0.1 -p 3011`. Look at the same cases in Ukrainian and English. When the limit is reached, restart the fake server on 8011 to start from zero. Stop your three processes by PID.

## Report

Say what each case showed and what was not checked. The fake model does not check the prompts, the quality of the answers or the real prices. Only a request with the real key does, and it needs the owner's approval.
