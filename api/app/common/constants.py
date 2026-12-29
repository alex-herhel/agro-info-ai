from enum import StrEnum
from http import HTTPStatus

APP_TITLE = "AgroInfo"
API_PREFIX = "/api"
SERVICE_NAME = "agro-info-ai"

LOGGER_NAME = "uvicorn.error"
UNEXPECTED_ERROR_LOG = "Unexpected error: %s\n%s"

# Below the warning level these libraries log addresses and messages with coordinates.
LIBRARY_LOGGER_NAMES = ["httpx", "httpcore", "httpx2", "httpcore2", "mcp"]

MONTHS_IN_YEAR = 12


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
