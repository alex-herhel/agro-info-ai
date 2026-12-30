from http import HTTPStatus

from ..common.models import ErrorResponse

CHAT_ERROR_RESPONSES: dict[int | str, dict] = {
    HTTPStatus.UNPROCESSABLE_ENTITY: {"model": ErrorResponse},
}

# A proxy that compresses the stream could hold back its pieces until there are enough of them.
STREAM_HEADERS = {"Cache-Control": "no-transform"}

INVALID_ADDRESS_DETAIL = "The address of the visitor is invalid."

VISITOR_COOKIE = "visitor"
VISITOR_COOKIE_SECONDS = 365 * 24 * 60 * 60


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
