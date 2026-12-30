import os
import tempfile
from pathlib import Path

from fastapi import FastAPI

from app.harness.constants import IP_SALT_VARIABLE, KEY_VARIABLE, USAGE_FILE_VARIABLE
from app.langgraph_flow import graph
from app.main import create_app
from app.mcp_client.constants import MCP_URL_VARIABLE

from .constants import (
    FAKE_KEY,
    FAKE_MCP_URL,
    FAKE_SALT,
    TEMPORARY_FOLDER_PREFIX,
    USAGE_FILE_NAME,
)
from .model import create_fake_ai_client


# The real server with a fake model, a fake key and its own counters. For development only.
def create_fake_app() -> FastAPI:
    usage_file = Path(tempfile.mkdtemp(prefix=TEMPORARY_FOLDER_PREFIX)) / USAGE_FILE_NAME

    os.environ[KEY_VARIABLE] = FAKE_KEY
    os.environ[IP_SALT_VARIABLE] = FAKE_SALT
    os.environ[USAGE_FILE_VARIABLE] = str(usage_file)
    os.environ[MCP_URL_VARIABLE] = FAKE_MCP_URL

    graph.create_ai_client = create_fake_ai_client

    return create_app()
