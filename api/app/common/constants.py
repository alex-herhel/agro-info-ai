from enum import StrEnum

# The body of the health addresses of both servers.
HEALTH_STATUS = {"status": "ok"}

LOGGER_NAME = "uvicorn.error"
UNEXPECTED_ERROR_LOG = "Unexpected error: %s\n%s"

# Below the warning level these libraries log addresses, messages and coordinates.
LIBRARY_LOGGER_NAMES = ["httpx", "httpcore", "httpx2", "httpcore2", "mcp", "anthropic"]

MONTHS_IN_YEAR = 12


class Language(StrEnum):
    ENGLISH = "en"
    UKRAINIAN = "uk"


# The steps of an answer, in this order. The browser shows the current one while it waits.
class StepName(StrEnum):
    CLASSIFY = "classify"
    FETCH_WEATHER = "fetch_weather"
    WRITE_ANSWER = "write_answer"


# Why there is no answer, or what to keep in mind about it. The browser has a text for each code.
class WarningCode(StrEnum):
    PLOT_REQUIRED = "plot_required"
    NOT_CONFIGURED = "not_configured"
    NO_REQUESTS_LEFT = "no_requests_left"
    BUDGET_REACHED = "budget_reached"
    OFF_TOPIC = "off_topic"
    WEATHER_UNAVAILABLE = "weather_unavailable"
    REFUSED = "refused"
    AI_UNAVAILABLE = "ai_unavailable"
    LARGE_PLOT = "large_plot"


# The charts that the app can show.
class ChartMetric(StrEnum):
    TEMPERATURE = "temperature"
    PRECIPITATION = "precipitation"
    LOWEST_TEMPERATURE = "lowest_temperature"
    FROST_DAYS = "frost_days"
    HOT_DAYS = "hot_days"
    SNOW_DAYS = "snow_days"
    SOIL_MOISTURE = "soil_moisture"
