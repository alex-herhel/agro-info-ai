import logging
import traceback
from collections.abc import Awaitable, Callable, Mapping
from http import HTTPStatus

from fastapi import FastAPI, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

from .constants import (
    FIELD_ERROR_DETAILS,
    LOGGER_NAME,
    SERVICE_NAME,
    UNEXPECTED_ERROR_LOG,
    ErrorDetail,
    ErrorMediaType,
    ErrorStatus,
    ErrorTitle,
    ErrorType,
    PydanticErrorType,
)
from .models import ErrorResponse, InvalidField

logger = logging.getLogger(LOGGER_NAME)


def get_error_response(
    status_code: int,
    error_type: str,
    title: str,
    detail: str,
    errors: list[InvalidField] | None = None,
    headers: Mapping[str, str] | None = None,
) -> JSONResponse:
    invalid_fields = errors or None

    body = ErrorResponse(
        type=error_type,
        title=title,
        status=status_code,
        detail=detail,
        service=SERVICE_NAME,
        errors=invalid_fields,
    )

    content = body.model_dump(exclude_none=True)

    return JSONResponse(
        content=content,
        status_code=status_code,
        headers=headers,
        media_type=ErrorMediaType.PROBLEM_JSON,
    )


def _get_field_name(error: dict) -> str:
    location = error["loc"][1:]

    if location and isinstance(location[0], int):
        return ""

    # The last part is the unknown name itself, which comes from the input.
    if error["type"] == PydanticErrorType.UNKNOWN_FIELD:
        location = location[:-1]

    names = map(str, location)

    return ".".join(names)


def _get_invalid_field(error: dict) -> InvalidField:
    field = _get_field_name(error)
    detail = FIELD_ERROR_DETAILS.get(error["type"], error["msg"])

    return InvalidField(field=field, detail=detail)


async def handle_http_error(request: Request, error: HTTPException) -> JSONResponse:
    status_code = error.status_code
    title = HTTPStatus(status_code).phrase
    detail = str(error.detail)
    headers = error.headers

    return get_error_response(
        status_code=status_code,
        error_type=ErrorType.BLANK,
        title=title,
        detail=detail,
        headers=headers,
    )


async def handle_invalid_input(request: Request, error: RequestValidationError) -> JSONResponse:
    invalid_fields = [_get_invalid_field(item) for item in error.errors()]
    errors = [invalid_field for invalid_field in invalid_fields if invalid_field.field]
    detail = ErrorDetail.INVALID_FIELDS if errors else invalid_fields[0].detail

    return get_error_response(
        status_code=ErrorStatus.INVALID_INPUT,
        error_type=ErrorType.INVALID_INPUT,
        title=ErrorTitle.INVALID_INPUT,
        detail=detail,
        errors=errors,
    )


# The error message can repeat the input, so only the error type and the code lines are logged.
def log_unexpected_error(error: Exception) -> None:
    error_name = type(error).__name__
    code_lines = "".join(traceback.format_tb(error.__traceback__))

    logger.error(UNEXPECTED_ERROR_LOG, error_name, code_lines)


async def handle_unexpected_error(
    request: Request, call_next: Callable[[Request], Awaitable[Response]]
) -> Response:
    try:
        return await call_next(request)
    except Exception as error:
        log_unexpected_error(error)

        return get_error_response(
            status_code=ErrorStatus.INTERNAL,
            error_type=ErrorType.BLANK,
            title=ErrorStatus.INTERNAL.phrase,
            detail=ErrorDetail.INTERNAL,
        )


def register_error_handlers(app: FastAPI) -> None:
    app.add_exception_handler(HTTPException, handle_http_error)
    app.add_exception_handler(RequestValidationError, handle_invalid_input)
    app.middleware("http")(handle_unexpected_error)
