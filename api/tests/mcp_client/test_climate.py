import asyncio

import httpx
import pytest

from app.common.constants import ChartMetric
from app.mcp_client.climate import get_plot_climate
from tests.constants import PLOT
from tests.fakes import FakeOpenMeteo


def test_weather_of_a_plot_has_five_years_of_every_metric() -> None:
    climate = asyncio.run(get_plot_climate(PLOT))

    assert (climate.from_year, climate.to_year) == (2021, 2025)
    assert set(climate.metrics) == set(ChartMetric)
    assert all(len(years) == 5 for years in climate.metrics.values())


def test_open_meteo_gets_only_the_rounded_center(open_meteo: FakeOpenMeteo) -> None:
    asyncio.run(get_plot_climate(PLOT))

    params = open_meteo.requests[0].url.params

    assert (params["latitude"], params["longitude"]) == ("49.6", "31.5")


def test_repeated_point_is_not_requested_again(open_meteo: FakeOpenMeteo) -> None:
    first = asyncio.run(get_plot_climate(PLOT))
    second = asyncio.run(get_plot_climate(PLOT))

    assert second == first
    assert len(open_meteo.requests) == 1


@pytest.mark.parametrize(
    "failure",
    [
        pytest.param({"error": httpx.ReadTimeout("Too slow")}, id="timeout"),
        pytest.param({"reply": httpx.Response(200, text="not JSON")}, id="not JSON"),
        pytest.param({"reply": httpx.Response(200, json={"daily": {}})}, id="no values"),
    ],
)
def test_failed_weather_is_unavailable_and_not_saved(
    open_meteo: FakeOpenMeteo, failure: dict
) -> None:
    vars(open_meteo).update(failure)

    assert asyncio.run(get_plot_climate(PLOT)) is None

    open_meteo.error = open_meteo.reply = None

    assert asyncio.run(get_plot_climate(PLOT)) is not None
