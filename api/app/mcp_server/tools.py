from mcp.server.mcpserver.exceptions import ToolError

from ..common.handlers import log_unexpected_error
from ..common.models import Climate
from . import climate as climate_service
from .constants import WEATHER_UNAVAILABLE_MESSAGE
from .errors import WeatherUnavailableError


# The docstring is the description of the tool that MCP clients see.
async def get_climate(latitude: float, longitude: float) -> Climate:
    """Average temperature, precipitation and frost days of a point for the last 10 full years."""
    try:
        return await climate_service.get_climate(latitude, longitude)
    except WeatherUnavailableError:
        raise ToolError(WEATHER_UNAVAILABLE_MESSAGE) from None
    except Exception as error:
        log_unexpected_error(error)
        raise ToolError(WEATHER_UNAVAILABLE_MESSAGE) from None
