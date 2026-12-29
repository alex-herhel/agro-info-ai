from functools import partial

import httpx
import pytest
from fake_open_meteo import FakeOpenMeteo
from fastapi.testclient import TestClient

from app.main import create_app
from app.mcp_server.climate import climate_cache
from app.mcp_server.main import create_mcp_server
from app.modules.chat.services import climate as climate_service


@pytest.fixture(name="client")
def create_client():
    app = create_app()

    return TestClient(app, raise_server_exceptions=False)


# Used by every test, so no test can reach the real service.
@pytest.fixture(name="open_meteo", autouse=True)
def replace_open_meteo(monkeypatch):
    fake = FakeOpenMeteo()
    transport = httpx.MockTransport(fake.handle_request)

    monkeypatch.setattr(httpx, "AsyncClient", partial(httpx.AsyncClient, transport=transport))
    monkeypatch.setattr(climate_service, "get_climate_server", create_mcp_server)
    climate_cache.clear()

    return fake
