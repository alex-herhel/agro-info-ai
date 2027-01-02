import socket
from collections.abc import Callable
from pathlib import Path

import httpx
import httpx2
import pytest
from fastapi import FastAPI

from app.harness import limits
from app.harness.constants import (
    DAILY_CAP_VARIABLE,
    DOCS_VARIABLE,
    IP_SALT_VARIABLE,
    KEY_VARIABLE,
    MONTHLY_CAP_VARIABLE,
    REQUEST_LIMIT_VARIABLE,
    TRUSTED_PROXIES_VARIABLE,
    USAGE_FILE_VARIABLE,
)
from app.harness.settings import get_settings
from app.llm_connect import messages
from app.main import create_app
from app.mcp_client import climate as climate_client
from app.mcp_server import climate
from app.mcp_server.main import create_mcp_server
from scripts.fake_chat import model as fake_model
from scripts.fake_chat.constants import FAKE_KEY, FAKE_SALT

from .fakes import FakeAnthropic, FakeClock, FakeOpenMeteo
from .helpers import Visitor

# pytest gives a fixture to every test that has a parameter with its name. With autouse it runs
# for every test. monkeypatch undoes its changes after each test.


# A fake key, default settings and an empty temporary file for the counters.
@pytest.fixture(autouse=True)
def environment(monkeypatch: pytest.MonkeyPatch, tmp_path: Path) -> None:
    for variable in [
        REQUEST_LIMIT_VARIABLE,
        DAILY_CAP_VARIABLE,
        MONTHLY_CAP_VARIABLE,
        DOCS_VARIABLE,
        TRUSTED_PROXIES_VARIABLE,
    ]:
        monkeypatch.delenv(variable, raising=False)

    monkeypatch.setenv(KEY_VARIABLE, FAKE_KEY)
    monkeypatch.setenv(IP_SALT_VARIABLE, FAKE_SALT)
    monkeypatch.setenv(USAGE_FILE_VARIABLE, str(tmp_path / "usage.sqlite3"))

    get_settings.cache_clear()
    climate.climate_cache.clear()


@pytest.fixture(autouse=True)
def no_network(monkeypatch: pytest.MonkeyPatch) -> None:
    def refuse_connection(*_: object) -> None:
        raise OSError("A test tried to use the network")

    monkeypatch.setattr(socket.socket, "connect", refuse_connection)
    monkeypatch.setattr(socket, "getaddrinfo", refuse_connection)


@pytest.fixture(autouse=True)
def clock(monkeypatch: pytest.MonkeyPatch) -> FakeClock:
    fake_clock = FakeClock()
    monkeypatch.setattr(limits, "datetime", fake_clock)
    monkeypatch.setattr(climate, "date", fake_clock)
    monkeypatch.setattr(messages, "date", fake_clock)

    return fake_clock


# The app calls Anthropic through httpx2 and Open-Meteo through httpx. The fakes take the place of
# the network under each library, so the whole code of the app runs.
@pytest.fixture(autouse=True)
def anthropic(monkeypatch: pytest.MonkeyPatch) -> FakeAnthropic:
    fake = FakeAnthropic()
    monkeypatch.setattr(fake_model, "PIECE_DELAY", 0)
    monkeypatch.setattr(
        httpx2.AsyncHTTPTransport,
        "handle_async_request",
        lambda _, request: fake.handle_request(request),
    )

    return fake


@pytest.fixture(autouse=True)
def open_meteo(monkeypatch: pytest.MonkeyPatch) -> FakeOpenMeteo:
    fake = FakeOpenMeteo()
    monkeypatch.setattr(
        httpx.AsyncHTTPTransport,
        "handle_async_request",
        lambda _, request: fake.handle_request(request),
    )

    return fake


# The MCP client takes an address or a server. With a server it runs inside the test.
@pytest.fixture(autouse=True)
def climate_server(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(climate_client, "get_mcp_url", create_mcp_server)


# Starts the app with these environment variables: start_app(AGRO_INFO_REQUEST_LIMIT="1").
@pytest.fixture
def start_app(monkeypatch: pytest.MonkeyPatch) -> Callable[..., FastAPI]:
    def start(**variables: str) -> FastAPI:
        for name, value in variables.items():
            monkeypatch.setenv(name, value)

        get_settings.cache_clear()

        return create_app()

    return start


@pytest.fixture
def visitor(start_app: Callable[..., FastAPI]) -> Visitor:
    return Visitor(start_app())
