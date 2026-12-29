import asyncio
import logging
import os

from mcp import Client

from ....common.constants import LOGGER_NAME
from ....common.models import Climate
from ..schemas.api import OblastSelection, PlotSelection
from .constants import (
    CLIMATE_FAILURE_LOG,
    CLIMATE_TIMEOUT,
    CLIMATE_TOOL,
    DEFAULT_MCP_URL,
    MCP_URL_VARIABLE,
    OBLAST_POINTS,
)
from .selection import get_plot_center

logger = logging.getLogger(LOGGER_NAME)


def get_climate_server() -> str:
    return os.environ.get(MCP_URL_VARIABLE) or DEFAULT_MCP_URL


def get_climate_point(selection: PlotSelection | OblastSelection) -> tuple[float, float]:
    if selection.kind == "plot":
        return get_plot_center(selection.points)

    return OBLAST_POINTS[selection.code]


async def get_climate(selection: PlotSelection | OblastSelection) -> Climate | None:
    longitude, latitude = get_climate_point(selection)
    arguments = {"latitude": latitude, "longitude": longitude}

    try:
        async with asyncio.timeout(CLIMATE_TIMEOUT), Client(get_climate_server()) as client:
            result = await client.call_tool(CLIMATE_TOOL, arguments)

        if result.is_error:
            return None

        return Climate.model_validate(result.structured_content)
    # Whatever happens to the weather, the visitor still gets a reply.
    except Exception as error:
        logger.warning(CLIMATE_FAILURE_LOG, type(error).__name__)
        return None
