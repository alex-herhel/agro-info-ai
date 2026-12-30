import asyncio
import json
from collections.abc import AsyncIterator

import httpx2
from anthropic import AsyncAnthropic

from .constants import (
    AGRO_CLASS,
    EVENT_STREAM_HEADERS,
    FAKE_ANSWER,
    FAKE_KEY,
    INPUT_TOKENS,
    OFF_TOPIC_CLASS,
    OFF_TOPIC_WORD,
    OUTPUT_TOKENS,
    PIECE_DELAY,
    PIECE_LENGTH,
)


def get_fake_output(body: dict) -> dict:
    schema = body["output_config"]["format"]["schema"]

    if "category" not in schema["properties"]:
        return FAKE_ANSWER

    question = body["messages"][0]["content"].lower()

    return OFF_TOPIC_CLASS if OFF_TOPIC_WORD in question else AGRO_CLASS


def get_events(model: str, text: str) -> list[dict]:
    message = {
        "id": "msg_fake",
        "type": "message",
        "role": "assistant",
        "model": model,
        "content": [],
        "stop_reason": None,
        "stop_sequence": None,
        "usage": {"input_tokens": INPUT_TOKENS, "output_tokens": 1},
    }
    pieces = [text[start : start + PIECE_LENGTH] for start in range(0, len(text), PIECE_LENGTH)]
    deltas = [
        {
            "type": "content_block_delta",
            "index": 0,
            "delta": {"type": "text_delta", "text": piece},
        }
        for piece in pieces
    ]

    return [
        {"type": "message_start", "message": message},
        {"type": "content_block_start", "index": 0, "content_block": {"type": "text", "text": ""}},
        *deltas,
        {"type": "content_block_stop", "index": 0},
        {
            "type": "message_delta",
            "delta": {"stop_reason": "end_turn", "stop_sequence": None},
            "usage": {"output_tokens": OUTPUT_TOKENS},
        },
        {"type": "message_stop"},
    ]


async def stream_events(events: list[dict]) -> AsyncIterator[bytes]:
    for event in events:
        yield f"event: {event['type']}\ndata: {json.dumps(event)}\n\n".encode()
        await asyncio.sleep(PIECE_DELAY)


# Answers instead of Anthropic. Nothing goes to the network.
async def handle_request(request: httpx2.Request) -> httpx2.Response:
    body = json.loads(request.content)
    text = json.dumps(get_fake_output(body))
    events = get_events(body["model"], text)

    return httpx2.Response(200, headers=EVENT_STREAM_HEADERS, content=stream_events(events))


# The real client with a fake network, so the code of the app that reads the stream runs too.
def create_fake_ai_client(api_key: str) -> AsyncAnthropic:
    http_client = httpx2.AsyncClient(transport=httpx2.MockTransport(handle_request))

    return AsyncAnthropic(api_key=FAKE_KEY, http_client=http_client, max_retries=0)
