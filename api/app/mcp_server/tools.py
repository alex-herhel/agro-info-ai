from mcp.server.mcpserver.exceptions import ToolError

from ..common.handlers import log_unexpected_error
from ..common.models import Climate
from . import climate as climate_service
from .constants import WEATHER_UNAVAILABLE_MESSAGE
from .errors import WeatherUnavailableError


# The docstring is the description of the tool that MCP clients see.
async def get_climate(latitude: float, longitude: float) -> Climate:
    """Weather of a point in Ukraine for each of the last 5 full years, by month.

    For every year it returns 12 monthly values and one value of the year: mean temperature (°C),
    precipitation (mm), lowest temperature (°C), frost days (below 0 °C), hot days (30 °C or more),
    snow days (1 cm of snow or more) and moisture of the top 7 cm of the soil (% of its volume).
    Not a forecast.
    """
    try:
        return await climate_service.get_climate(latitude, longitude)
    except WeatherUnavailableError:
        raise ToolError(WEATHER_UNAVAILABLE_MESSAGE) from None
    except Exception as error:
        log_unexpected_error(error)
        raise ToolError(WEATHER_UNAVAILABLE_MESSAGE) from None
