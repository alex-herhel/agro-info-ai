import asyncio
import logging
import os

from mcp import Client

from ..common.constants import LOGGER_NAME
from ..common.models import Climate
from .constants import (
    CLIMATE_FAILURE_LOG,
    CLIMATE_TOOL,
    DEFAULT_MCP_URL,
    MCP_URL_VARIABLE,
    WEATHER_TIMEOUT,
)

logger = logging.getLogger(LOGGER_NAME)


def get_mcp_url() -> str:
    return os.environ.get(MCP_URL_VARIABLE) or DEFAULT_MCP_URL


def get_middle(values: list[float]) -> float:
    return (min(values) + max(values)) / 2


def get_plot_center(plot: list[tuple[float, float]]) -> tuple[float, float]:
    longitudes = [longitude for longitude, _ in plot]
    latitudes = [latitude for _, latitude in plot]

    return get_middle(longitudes), get_middle(latitudes)


async def get_plot_climate(plot: list[tuple[float, float]]) -> Climate | None:
    longitude, latitude = get_plot_center(plot)
    arguments = {"latitude": latitude, "longitude": longitude}

    try:
        async with asyncio.timeout(WEATHER_TIMEOUT), Client(get_mcp_url()) as client:
            result = await client.call_tool(CLIMATE_TOOL, arguments)

        if result.is_error:
            return None

        return Climate.model_validate(result.structured_content)
    # Whatever happens to the weather, the visitor still gets a reply.
    except Exception as error:
        logger.warning(CLIMATE_FAILURE_LOG, type(error).__name__)
        return None
