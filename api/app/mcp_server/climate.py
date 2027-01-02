from datetime import date, timedelta

from ..common.models import Climate
from .constants import MAX_CACHED_POINTS, POINT_DIGITS, WEATHER_DELAY, YEAR_COUNT
from .metrics import get_climate_metrics
from .open_meteo import get_daily_weather

CacheKey = tuple[float, float, int]

climate_cache: dict[CacheKey, Climate] = {}


def get_last_complete_year(today: date) -> int:
    last_available_day = today - WEATHER_DELAY
    next_day = last_available_day + timedelta(days=1)

    return next_day.year - 1


def update_cache(key: CacheKey, climate: Climate) -> None:
    if len(climate_cache) >= MAX_CACHED_POINTS:
        oldest_key = next(iter(climate_cache))
        del climate_cache[oldest_key]

    climate_cache[key] = climate


# Takes the saved result of the rounded point, or asks Open-Meteo.
async def get_point_climate(latitude: float, longitude: float) -> Climate:
    latitude = round(latitude, POINT_DIGITS)
    longitude = round(longitude, POINT_DIGITS)
    to_year = get_last_complete_year(date.today())
    from_year = to_year - YEAR_COUNT + 1
    key = (latitude, longitude, to_year)

    if key in climate_cache:
        return climate_cache[key]

    weather = await get_daily_weather(latitude, longitude, from_year, to_year)
    climate = get_climate_metrics(weather, from_year, to_year)
    update_cache(key, climate)

    return climate
