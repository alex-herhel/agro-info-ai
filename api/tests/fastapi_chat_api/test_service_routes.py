from collections.abc import Callable

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.mcp_server.main import create_app as create_climate_app
from tests.helpers import Visitor

StartApp = Callable[..., FastAPI]


def test_limit_says_when_the_spending_limit_is_reached(start_app: StartApp) -> None:
    visitor = Visitor(start_app(AGRO_INFO_DAILY_CAP_USD="0"))

    assert visitor.get_limit()["is_budget_reached"]


def test_wrong_visitor_address_is_a_client_error(start_app: StartApp) -> None:
    visitor = Visitor(start_app(), ip="not-an-address")

    assert visitor.client.get("/api/chat/limit").status_code == 400


@pytest.mark.parametrize("path", ["/docs", "/redoc", "/openapi.json"])
def test_api_description_is_closed_until_the_setting_opens_it(
    start_app: StartApp, path: str
) -> None:
    assert TestClient(start_app()).get(path).status_code == 404
    assert TestClient(start_app(AGRO_INFO_DOCS="true")).get(path).status_code == 200


def test_both_servers_say_that_they_are_alive(start_app: StartApp) -> None:
    api_health = TestClient(start_app()).get("/api/health")
    climate_health = TestClient(create_climate_app()).get("/health")

    assert api_health.json() == {"status": "ok"}
    assert climate_health.json() == {"status": "ok"}
