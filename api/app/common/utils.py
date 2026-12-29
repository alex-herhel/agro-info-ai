import logging
from http import HTTPStatus

from fastapi import FastAPI
from fastapi.responses import JSONResponse

from .constants import LIBRARY_LOGGER_NAMES, ErrorMediaType


def update_openapi_error_media_type(app: FastAPI) -> None:
    get_default_schema = app.openapi

    def get_schema() -> dict:
        schema = get_default_schema()

        for operations in schema["paths"].values():
            for operation in operations.values():
                for status_code, response in operation["responses"].items():
                    content = response.get("content", {})

                    if (
                        int(status_code) >= HTTPStatus.BAD_REQUEST
                        and JSONResponse.media_type in content
                    ):
                        content[ErrorMediaType.PROBLEM_JSON.value] = content.pop(
                            JSONResponse.media_type
                        )

        return schema

    app.openapi = get_schema


def update_library_log_levels() -> None:
    for name in LIBRARY_LOGGER_NAMES:
        logging.getLogger(name).setLevel(logging.WARNING)
