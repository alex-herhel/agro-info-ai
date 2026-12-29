from mcp.server import MCPServer
from starlette.applications import Starlette

from ..common.utils import update_library_log_levels
from .constants import SERVER_NAME
from .tools import get_climate


def create_mcp_server() -> MCPServer:
    server = MCPServer(SERVER_NAME, log_level=None)
    server.add_tool(get_climate)

    return server


def create_app() -> Starlette:
    update_library_log_levels()

    return create_mcp_server().streamable_http_app(stateless_http=True, json_response=True)
