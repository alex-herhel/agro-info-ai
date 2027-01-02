from enum import StrEnum
from http import HTTPStatus

from .error_schemas import ErrorResponse

APP_TITLE = "AgroInfo"
API_PREFIX = "/api"
OPENAPI_PATH = "/openapi.json"
SERVICE_NAME = "agro-info-ai"

CHAT_ERROR_RESPONSES: dict[int | str, dict] = {
    HTTPStatus.UNPROCESSABLE_ENTITY: {"model": ErrorResponse},
}

# A proxy that compresses the stream could hold back its pieces until there are enough of them.
STREAM_HEADERS = {"Cache-Control": "no-transform"}

INVALID_ADDRESS_DETAIL = "The address of the visitor is invalid."

VISITOR_COOKIE = "visitor"
VISITOR_COOKIE_SECONDS = 365 * 24 * 60 * 60

LARGE_PLOT_KILOMETERS = 20
KILOMETERS_IN_DEGREE = 111.32


class MessageLength:
    MIN = 1
    MAX = 4000


class PlotPoints:
    MIN = 3
    MAX = 1000


class LongitudeRange:
    MIN = 22.137
    MAX = 40.228


class LatitudeRange:
    MIN = 44.384
    MAX = 52.38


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


class PydanticErrorType(StrEnum):
    MISSING = "missing"
    UNKNOWN_FIELD = "extra_forbidden"


# The default Pydantic texts of some of these errors repeat the input.
FIELD_ERROR_DETAILS: dict[str, ErrorDetail] = {
    PydanticErrorType.MISSING: ErrorDetail.REQUIRED_FIELD,
    PydanticErrorType.UNKNOWN_FIELD: ErrorDetail.UNKNOWN_FIELD,
}


class ErrorMediaType(StrEnum):
    PROBLEM_JSON = "application/problem+json"
