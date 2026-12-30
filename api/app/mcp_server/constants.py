from datetime import timedelta

from ..common.constants import ChartMetric
from .schemas import DailyWeather, MetricRule, Summary

SERVER_NAME = "agro-info-climate"
WEATHER_UNAVAILABLE_MESSAGE = "Weather data is unavailable."

YEAR_COUNT = 5
WEATHER_DELAY = timedelta(days=7)

POINT_DIGITS = 1
RESULT_DIGITS = 1
MAX_CACHED_POINTS = 100

MIN_FILLED_SHARE = 0.5

# Temperatures are in °C, precipitation in mm, the depth of snow in meters. The moisture of the
# soil arrives as a share of its volume and is shown in percent.
METRIC_RULES = {
    ChartMetric.TEMPERATURE: MetricRule(variable="temperature_2m_mean", summary=Summary.MEAN),
    ChartMetric.PRECIPITATION: MetricRule(variable="precipitation_sum", summary=Summary.SUM),
    ChartMetric.LOWEST_TEMPERATURE: MetricRule(variable="temperature_2m_min", summary=Summary.MIN),
    ChartMetric.FROST_DAYS: MetricRule(
        variable="temperature_2m_min", summary=Summary.COUNT, below=0
    ),
    ChartMetric.HOT_DAYS: MetricRule(
        variable="temperature_2m_max", summary=Summary.COUNT, at_least=30
    ),
    ChartMetric.SNOW_DAYS: MetricRule(
        variable="snow_depth_mean", summary=Summary.COUNT, at_least=0.01
    ),
    ChartMetric.SOIL_MOISTURE: MetricRule(
        variable="soil_moisture_0_to_7cm_mean", summary=Summary.MEAN, multiplier=100
    ),
}

OPEN_METEO_URL = "https://archive-api.open-meteo.com/v1/archive"
OPEN_METEO_TIMEOUT = 20
OPEN_METEO_PARAMS = {
    "daily": ",".join(name for name in DailyWeather.model_fields if name != "time"),
    "timezone": "Europe/Kyiv",
    # ERA5-Land has no precipitation here, so this model takes it from ERA5.
    "models": "era5_seamless",
}
OPEN_METEO_FAILURE_LOG = "The Open-Meteo request failed: %s"
