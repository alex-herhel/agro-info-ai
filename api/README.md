# API

The server of AgroInfo: a JSON API under `/api`, and a separate climate server that speaks MCP. There is no database. The climate server calls [Open-Meteo](https://open-meteo.com/); the API calls only the climate server.
How to install, run and test it is described in the [root README](../README.md).

## Folders

Paths are relative to `app/`; `main.py` creates the server and includes the routers.

| Path | What is there |
|---|---|
| `modules/chat/routers/` | The endpoint: `api_router.py` |
| `modules/chat/schemas/` | Request and response models, limits and oblast codes |
| `modules/chat/services/` | The center and the size of a plot (`selection.py`), the request to the climate server (`climate.py`), the points of the oblasts (`constants.py`) |
| `modules/chat/responses/` | Turns the selection and the climate into the response |
| `mcp_server/` | The climate server, a separate process: `main.py` creates it, `tools.py` holds its only tool, `climate.py` the saved results, `open_meteo.py` the request, `metrics.py` the calculations |
| `common/` | Error handlers, the error format and the climate model used by both servers |

## `POST /api/chat`

```json
{
  "message": "Is this land good for wheat?",
  "selection": { "kind": "plot", "points": [[31.50, 49.60], [31.52, 49.60], [31.52, 49.59]] }
}
```

- `message`: 1 to 4000 characters without the spaces around it.
- `selection`: a plot, an oblast such as `{ "kind": "oblast", "code": "UA-51" }`, or `null`. It is required.
- A plot has 3 to 1000 points inside the bounding box of Ukraine, longitude first.
- Unknown fields are refused.

The response is a list of blocks. The first one is always `selection`, which says what the server received:

```json
{
  "blocks": [
    {
      "type": "selection",
      "selection": {
        "kind": "plot",
        "point_count": 3,
        "center": { "latitude": 49.595, "longitude": 31.51 }
      }
    }
  ]
}
```

The center is the middle of the bounding box of the plot. For an oblast `selection` holds its code, without a selection it is `null` and there are no other blocks.

With a selection there are three `chart` blocks, one for each `metric`: `temperature` (°C), `precipitation` (mm) and `frost_days`. `monthly` starts with January:

```json
{
  "type": "chart",
  "metric": "temperature",
  "series": [
    {
      "from_year": 2016,
      "to_year": 2025,
      "monthly": [-1.9, -0.5, 4.0, 10.5, 15.6, 21.3, 22.6, 22.4, 17.0, 10.4, 4.0, 0.4],
      "annual": 10.5
    }
  ]
}
```

A `warning` block, such as `{ "type": "warning", "code": "large_plot" }`, has one of these codes:

| Code | Meaning |
|---|---|
| `oblast_single_point` | The numbers are for one point of the oblast |
| `large_plot` | The plot is more than about 20 km across, the numbers are for its center |
| `weather_unavailable` | There are no charts: Open-Meteo or the climate server did not answer. The status is still 200 |

## Climate server

The MCP server has one tool, `get_climate(latitude, longitude)`. It returns the averages of the last 10 full years; a year counts as full 7 days after its end.

- Temperature is the mean of the daily means. Precipitation is the average total of a month. A frost day has a minimum below 0 °C at a height of 2 m.
- Missing days are skipped. If more than half of the days of a month are missing, the weather is unavailable.
- The point is rounded to 0.1° before the request. The results of the last 500 points are kept in memory until the server restarts; failures are not kept.
- Open-Meteo has 7 seconds to answer, the climate server 8.5 seconds, the browser waits 10. Nothing is retried.
- The model is `era5_seamless`: temperature from ERA5-Land, precipitation from ERA5. In `era5_land` Open-Meteo has no precipitation.
- It listens only on 127.0.0.1 and has no login, so do not open its port to a network.

## Path of a request

1. `api_router.create_chat_reply` gets the body, already checked by `schemas/api.py`.
2. `services/climate.py` finds the point and calls the tool of the climate server. There `tools.py` calls `climate.py`, which returns a saved result or asks `open_meteo.py` and `metrics.py` for a new one.
3. `responses/serializers.py` builds the response; `services/selection.py` finds the center of a plot.
4. If the body is invalid, `common/handlers.py` returns the error.

## Errors and privacy

- Every error is `application/problem+json` (RFC 9457) with `"service": "agro-info-ai"`. It names the wrong field and never repeats the input.
- Messages and coordinates are used for one request and are never stored or logged. Only the rounded point goes to Open-Meteo, and only the climate of that point is kept in memory. If the weather fails, only the type of the error is logged. The access log holds only the address, the method, the path and the status. An unexpected error is logged with its type and the code lines it came from, without its message and values.
