import json
from dataclasses import dataclass

from fastapi import FastAPI
from fastapi.testclient import TestClient
from httpx2 import Cookies, Response

from app.harness.limits import get_current_period
from app.harness.usage_store import open_usage_store

from .constants import ADDRESS, PLOT, QUESTION


# The events of one reply, sorted by what the visitor sees.
@dataclass
class Reply:
    events: list[dict]
    stages: list[str]
    deltas: list[str]
    charts: list[dict]
    warnings: list[str]
    answer: str | None
    cost: dict | None
    is_counted: bool


def get_reply(response: Response) -> Reply:
    events = [json.loads(line) for line in response.text.splitlines()]
    blocks = events[-1]["blocks"]

    return Reply(
        events=events,
        stages=[event["stage"] for event in events if event["type"] == "stage"],
        deltas=[event["text"] for event in events if event["type"] == "delta"],
        charts=[block for block in blocks if block["type"] == "chart"],
        warnings=[block["code"] for block in blocks if block["type"] == "warning"],
        answer=next((block["text"] for block in blocks if block["type"] == "text"), None),
        cost=next((block for block in blocks if block["type"] == "cost"), None),
        is_counted=events[-1]["is_counted"],
    )


# A browser with its own cookies at one address. Nothing goes to the network.
class Visitor:
    def __init__(self, app: FastAPI, ip: str = ADDRESS, cookies: Cookies | None = None) -> None:
        self.client = TestClient(app, client=(ip, 50000), cookies=cookies)

    def post(self, body: dict) -> Response:
        return self.client.post("/api/chat", json=body)

    def ask(self, message: str = QUESTION, plot: list | None = PLOT) -> Reply:
        return get_reply(self.post({"message": message, "plot": plot}))

    def get_limit(self) -> dict:
        return self.client.get("/api/chat/limit").json()


# The spending of this month, as the next request sees it.
def get_spent_usd() -> float:
    with open_usage_store(is_read_only=True) as store:
        return store.get_month_usd(get_current_period().month)
