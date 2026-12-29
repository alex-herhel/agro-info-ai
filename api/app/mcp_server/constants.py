from datetime import timedelta

SERVER_NAME = "agro-info-climate"
WEATHER_UNAVAILABLE_MESSAGE = "Weather data is unavailable."

YEAR_COUNT = 10
WEATHER_DELAY = timedelta(days=7)

POINT_DIGITS = 1
RESULT_DIGITS = 1
MAX_CACHED_POINTS = 500

FROST_TEMPERATURE = 0
MIN_FILLED_SHARE = 0.5

OPEN_METEO_URL = "https://archive-api.open-meteo.com/v1/archive"
OPEN_METEO_TIMEOUT = 7
OPEN_METEO_PARAMS = {
    "daily": "temperature_2m_mean,temperature_2m_min,precipitation_sum",
    "timezone": "Europe/Kyiv",
    # ERA5-Land has no precipitation here, so this model takes it from ERA5.
    "models": "era5_seamless",
}
OPEN_METEO_FAILURE_LOG = "The Open-Meteo request failed: %s"
