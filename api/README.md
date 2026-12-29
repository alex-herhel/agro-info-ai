# API

The server of AgroInfo: a JSON API under `/api`. It has no database and calls no other services.
How to install, run and test it is described in the [root README](../README.md).

## Folders

Paths are relative to `app/`; `main.py` creates the server and includes the routers.

| Path | What is there |
|---|---|
| `modules/chat/routers/` | The endpoint: `api_router.py` |
| `modules/chat/schemas/` | Request and response models, limits and oblast codes |
| `modules/chat/services/` | The center of a plot (`selection.py`); knows nothing about HTTP |
| `modules/chat/responses/` | Turns the selection into the response |
| `common/` | Error handlers and the error format |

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

The response is a list of blocks. The only type now is `selection`, which says what the server received:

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

The center is the middle of the bounding box of the plot. For an oblast `selection` holds its code, without a selection it is `null`.

## Path of a request

1. `api_router.create_chat_reply` gets the body, already checked by `schemas/api.py`.
2. `responses/serializers.py` builds the response; `services/selection.py` finds the center of a plot.
3. If the body is invalid, `common/handlers.py` returns the error.

## Errors and privacy

- Every error is `application/problem+json` (RFC 9457) with `"service": "agro-info-ai"`. It names the wrong field and never repeats the input.
- Messages and coordinates are used for one request and are never stored or logged. The access log holds only the address, the method, the path and the status. An unexpected error is logged with its type and the code lines it came from, without its message and values.
