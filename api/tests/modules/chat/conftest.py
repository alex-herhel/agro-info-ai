import pytest
from fastapi.testclient import TestClient

from app.main import create_app


@pytest.fixture(name="client")
def create_client():
    app = create_app()

    return TestClient(app, raise_server_exceptions=False)
