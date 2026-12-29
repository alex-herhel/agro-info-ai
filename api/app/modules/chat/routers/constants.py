from http import HTTPStatus

from ....common.models import ErrorResponse

CHAT_ERROR_RESPONSES: dict[int | str, dict] = {
    HTTPStatus.UNPROCESSABLE_ENTITY: {"model": ErrorResponse},
}
