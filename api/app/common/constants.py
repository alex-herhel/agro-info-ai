from enum import StrEnum
from http import HTTPStatus

APP_TITLE = "AgroInfo"
API_PREFIX = "/api"
OPENAPI_PATH = "/openapi.json"
SERVICE_NAME = "agro-info-ai"
# The body of the health addresses of both servers.
HEALTH_STATUS = {"status": "ok"}

LOGGER_NAME = "uvicorn.error"
UNEXPECTED_ERROR_LOG = "Unexpected error: %s\n%s"

# Below the warning level these libraries log addresses, messages and coordinates.
LIBRARY_LOGGER_NAMES = ["httpx", "httpcore", "httpx2", "httpcore2", "mcp", "anthropic"]

MONTHS_IN_YEAR = 12

LARGE_PLOT_KILOMETERS = 20
KILOMETERS_IN_DEGREE = 111.32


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


class ErrorType(StrEnum):
    BLANK = "about:blank"
    INVALID_INPUT = "/errors/invalid-input"


class ErrorTitle(StrEnum):
    INVALID_INPUT = "Invalid input"


class ErrorStatus:
    INVALID_INPUT = HTTPStatus.UNPROCESSABLE_ENTITY
    INTERNAL = HTTPStatus.INTERNAL_SERVER_ERROR


class ErrorDetail(StrEnum):
    INVALID_FIELDS = "Some fields are invalid."
    INTERNAL = "Something went wrong."
    REQUIRED_FIELD = "This field is required."
    UNKNOWN_FIELD = "Unknown fields are not allowed."
    UNKNOWN_KIND = "Unknown kind."


class PydanticErrorType(StrEnum):
    MISSING = "missing"
    UNKNOWN_FIELD = "extra_forbidden"
    UNKNOWN_KIND = "union_tag_invalid"


# The default Pydantic texts of some of these errors repeat the input.
FIELD_ERROR_DETAILS: dict[str, ErrorDetail] = {
    PydanticErrorType.MISSING: ErrorDetail.REQUIRED_FIELD,
    PydanticErrorType.UNKNOWN_FIELD: ErrorDetail.UNKNOWN_FIELD,
    PydanticErrorType.UNKNOWN_KIND: ErrorDetail.UNKNOWN_KIND,
}


class ErrorMediaType(StrEnum):
    PROBLEM_JSON = "application/problem+json"
