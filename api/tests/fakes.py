import json
from collections.abc import AsyncIterator
from datetime import date, datetime, timedelta, tzinfo

import httpx
import httpx2

from scripts.fake_chat import model as fake_model

from .constants import DAILY_WEATHER, TODAY

# The two services outside the app and the clock. Everything else in the tests is the real code.


class FakeClock:
    def __init__(self) -> None:
        self.time = TODAY

    def now(self, timezone: tzinfo) -> datetime:
        return self.time.astimezone(timezone)

    def today(self) -> date:
        return self.time.date()


# Answers as the fake model of scripts/fake_chat, or with the reply that a test sets for a step.
class FakeAnthropic:
    def __init__(self) -> None:
        self.requests: list[httpx2.Request] = []
        self.classify_reply: httpx2.Response | None = None
        self.answer_reply: httpx2.Response | None = None

    async def handle_request(self, request: httpx2.Request) -> httpx2.Response:
        if request.url.host != "api.anthropic.com":
            raise httpx2.ConnectError("Only Anthropic is expected here")

        self.requests.append(request)
        schema = json.loads(request.content)["output_config"]["format"]["schema"]
        reply = self.classify_reply if "category" in schema["properties"] else self.answer_reply

        return reply or await fake_model.handle_request(request)


def create_model_reply(text: str, stop_reason: str) -> httpx2.Response:
    events = fake_model.get_events("fake-model", text)
    events[-2]["delta"]["stop_reason"] = stop_reason

    return httpx2.Response(200, content=fake_model.stream_events(events))


def create_broken_reply() -> httpx2.Response:
    events = fake_model.get_events("fake-model", '{"answer": "These years suit')

    async def stream_first_events() -> AsyncIterator[bytes]:
        async for event in fake_model.stream_events(events[:4]):
            yield event

        raise httpx2.ReadError("The connection broke")

    return httpx2.Response(200, content=stream_first_events())


def create_error_reply(status_code: int) -> httpx2.Response:
    error = {"type": "error", "error": {"type": "api_error", "message": "A made-up error"}}

    return httpx2.Response(status_code, json=error)


# The same weather every day, or the reply or the error that a test sets.
class FakeOpenMeteo:
    def __init__(self) -> None:
        self.requests: list[httpx.Request] = []
        self.reply: httpx.Response | None = None
        self.error: Exception | None = None

    async def handle_request(self, request: httpx.Request) -> httpx.Response:
        if request.url.host != "archive-api.open-meteo.com":
            raise httpx.ConnectError("Only Open-Meteo is expected here")

        self.requests.append(request)

        if self.error:
            raise self.error

        return self.reply or create_weather_reply(request)


def create_weather_reply(request: httpx.Request) -> httpx.Response:
    start = date.fromisoformat(request.url.params["start_date"])
    end = date.fromisoformat(request.url.params["end_date"])
    days = [start + timedelta(days=index) for index in range((end - start).days + 1)]
    daily = {name: [value] * len(days) for name, value in DAILY_WEATHER.items()}

    return httpx.Response(200, json={"daily": {"time": [str(day) for day in days], **daily}})
