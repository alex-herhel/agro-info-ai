import asyncio

import httpx
import pytest
from constants_chat import OBLAST_CODES, PLOT, SECRET
from constants_climate import (
    METRICS,
    NEAR_PLOT,
    ROUNDED_LATITUDE,
    ROUNDED_LONGITUDE,
    SENT_PARAMS,
    TALL_PLOT,
    UNUSED_MCP_URL,
    WEATHER_FAILURES,
    WIDE_PLOT,
)
from fake_open_meteo import create_weather
from helpers_chat import get_blocks, get_metrics, get_warnings, send_message

from app.mcp_server import climate, open_meteo
from app.mcp_server.constants import OPEN_METEO_URL
from app.modules.chat.services import climate as climate_service


def test_plot_returns_three_charts_after_the_selection(client):
    blocks = get_blocks(send_message(client, PLOT))

    assert [block["type"] for block in blocks] == ["selection", "chart", "chart", "chart"]
    assert [block["metric"] for block in blocks[1:]] == METRICS

    [series] = blocks[1]["series"]
    assert series["to_year"] - series["from_year"] == 9
    assert series["monthly"] == [5.0] * 12
    assert series["annual"] == 5.0


@pytest.mark.parametrize("plot", [WIDE_PLOT, TALL_PLOT])
def test_large_plot_has_a_warning(client, plot):
    response = send_message(client, plot)

    assert get_metrics(response) == METRICS
    assert get_warnings(response) == ["large_plot"]


@pytest.mark.parametrize("code", OBLAST_CODES)
def test_oblast_returns_charts_of_one_point(client, code):
    response = send_message(client, {"kind": "oblast", "code": code})

    assert get_metrics(response) == METRICS
    assert get_warnings(response) == ["oblast_single_point"]


def test_no_selection_does_not_ask_for_the_weather(client, open_meteo):
    assert len(get_blocks(send_message(client, None))) == 1
    assert open_meteo.requests == []


def test_only_the_rounded_point_is_sent(client, open_meteo):
    send_message(client, PLOT, message=SECRET)

    [request] = open_meteo.requests
    params = request.url.params
    assert str(request.url).startswith(OPEN_METEO_URL)
    assert set(params) == SENT_PARAMS
    assert params["latitude"] == str(ROUNDED_LATITUDE)
    assert params["longitude"] == str(ROUNDED_LONGITUDE)
    assert request.content == b""
    assert SECRET not in f"{request.url}{request.headers}"


def test_weather_request_has_no_timeout_of_its_own(client, open_meteo):
    send_message(client, PLOT)

    [request] = open_meteo.requests
    assert all(value is None for value in request.extensions["timeout"].values())


def test_near_point_uses_the_saved_result(client, open_meteo):
    first_reply = get_blocks(send_message(client, PLOT))
    second_reply = get_blocks(send_message(client, NEAR_PLOT))

    assert first_reply[1:] == second_reply[1:]
    assert len(open_meteo.requests) == 1


def test_oldest_point_is_removed_from_a_full_cache(client, open_meteo, monkeypatch):
    monkeypatch.setattr(climate, "MAX_CACHED_POINTS", 1)

    for plot in [PLOT, WIDE_PLOT, PLOT]:
        send_message(client, plot)

    assert len(open_meteo.requests) == 3
    assert len(climate.climate_cache) == 1


@pytest.mark.parametrize("failure", WEATHER_FAILURES)
def test_weather_failure_gives_a_warning_and_is_not_saved(client, open_meteo, failure):
    open_meteo.failure = failure
    response = send_message(client, WIDE_PLOT)

    assert get_metrics(response) == []
    assert get_warnings(response) == ["weather_unavailable"]

    open_meteo.failure = None
    assert get_metrics(send_message(client, WIDE_PLOT)) == METRICS


def test_empty_weather_gives_a_warning(client, open_meteo):
    weather = create_weather(climate.date(2016, 1, 1), climate.date(2025, 12, 31))
    weather["precipitation_sum"] = [None] * len(weather["time"])
    open_meteo.failure = httpx.Response(200, json={"daily": weather})

    assert get_warnings(send_message(client, PLOT)) == ["weather_unavailable"]


def test_slow_weather_gives_a_warning(client, monkeypatch):
    async def wait(*args, **kwargs):
        await asyncio.sleep(5)

    monkeypatch.setattr(open_meteo, "OPEN_METEO_TIMEOUT", 0.01)
    monkeypatch.setattr(httpx.MockTransport, "handle_async_request", wait)

    assert get_warnings(send_message(client, PLOT)) == ["weather_unavailable"]


def test_stopped_mcp_server_gives_a_warning(client, monkeypatch):
    monkeypatch.setattr(climate_service, "get_climate_server", lambda: UNUSED_MCP_URL)

    assert get_warnings(send_message(client, PLOT)) == ["weather_unavailable"]


def test_slow_mcp_server_gives_a_warning(client, monkeypatch):
    async def wait(*args):
        await asyncio.sleep(5)

    monkeypatch.setattr(climate_service, "CLIMATE_TIMEOUT", 0.05)
    monkeypatch.setattr(climate, "get_daily_weather", wait)

    assert get_warnings(send_message(client, PLOT)) == ["weather_unavailable"]
