import asyncio
import logging

import httpx

from ..common.constants import LOGGER_NAME
from .constants import (
    OPEN_METEO_FAILURE_LOG,
    OPEN_METEO_PARAMS,
    OPEN_METEO_TIMEOUT,
    OPEN_METEO_URL,
)
from .errors import WeatherUnavailableError
from .schemas import DailyWeather, OpenMeteoResponse

logger = logging.getLogger(LOGGER_NAME)


async def get_daily_weather(
    latitude: float, longitude: float, from_year: int, to_year: int
) -> DailyWeather:
    params = OPEN_METEO_PARAMS | {
        "latitude": latitude,
        "longitude": longitude,
        "start_date": f"{from_year}-01-01",
        "end_date": f"{to_year}-12-31",
    }

    try:
        async with asyncio.timeout(OPEN_METEO_TIMEOUT), httpx.AsyncClient(timeout=None) as client:
            response = await client.get(OPEN_METEO_URL, params=params)

        response.raise_for_status()

        return OpenMeteoResponse.model_validate_json(response.content).daily
    # The error texts hold the coordinates, so only the type is logged.
    except (httpx.HTTPError, TimeoutError, ValueError) as error:
        logger.warning(OPEN_METEO_FAILURE_LOG, type(error).__name__)
        raise WeatherUnavailableError from None
